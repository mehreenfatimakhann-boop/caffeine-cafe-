import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

const PORT = 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = resolveInsideDataDir('enquiries.json');
const OWNER_AUTH_FILE = resolveInsideDataDir('owner-auth.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const ALLOWED_GUEST_OPTIONS = new Set([
  '1–2 Guests',
  '2 Guests',
  '3–4 Guests',
  '5–8 Guests',
  '9+ Guests (Group)',
]);

const ALLOWED_TIME_OPTIONS = new Set([
  'Morning / Lunch (11 AM – 3 PM)',
  'Late Afternoon (3 PM – 6 PM)',
  'Evening (6 PM – 9 PM)',
  'Late Evening (9 PM – 11 PM)',
]);

const ALLOWED_STATUSES = new Set(['new', 'reviewed', 'confirmed']);

interface EnquiryRecord {
  id: string;
  name: string;
  contact: string;
  guests: string;
  preferredTime: string;
  message: string;
  status: 'new' | 'reviewed' | 'confirmed';
  createdAt: string;
}

interface OwnerAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

function resolveInsideDataDir(filename: string): string {
  const safeBase = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeBase);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readEnquiries(): EnquiryRecord[] {
  ensureDataDir();
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeEnquiries(items: EnquiryRecord[]): void {
  ensureDataDir();
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function readOwnerAuth(): OwnerAuthRecord | null {
  ensureDataDir();
  if (!fs.existsSync(OWNER_AUTH_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(OWNER_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as OwnerAuthRecord;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function safeCompareStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function issueSessionToken(): string {
  const payload = {
    role: 'owner',
    exp: Date.now() + 12 * 60 * 60 * 1000,
    nonce: crypto.randomBytes(8).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'owner' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Owner sign-in is required to view enquiries.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

function isSafeExternalHttpsUrl(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function forwardEnquiryExternally(record: EnquiryRecord): Promise<{
  webhookSent: boolean;
  emailSent: boolean;
}> {
  let webhookSent = false;
  let emailSent = false;

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl && isSafeExternalHttpsUrl(webhookUrl)) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'Caffeine Aligarh Website',
          ...record,
        }),
      });
      webhookSent = resp.ok;
    } catch {
      webhookSent = false;
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const ownerEmail = process.env.OWNER_EMAIL?.trim();
  if (resendKey && ownerEmail) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Caffeine Website <onboarding@resend.dev>',
          to: [ownerEmail],
          subject: `New Caffeine Enquiry (${record.id}) from ${record.name}`,
          text: [
            `Reference: ${record.id}`,
            `Guest Name: ${record.name}`,
            `Contact: ${record.contact}`,
            `Party Size: ${record.guests}`,
            `Preferred Time: ${record.preferredTime}`,
            `Message: ${record.message || 'None'}`,
            `Received: ${record.createdAt}`,
          ].join('\n'),
        }),
      });
      emailSent = resp.ok;
    } catch {
      emailSent = false;
    }
  }

  return { webhookSent, emailSent };
}

function validateEnquiryBody(body: unknown): {
  valid: boolean;
  error?: string;
  data?: Omit<EnquiryRecord, 'id' | 'status' | 'createdAt'>;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid submission payload.' };
  }
  const input = body as Record<string, unknown>;
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const contact = typeof input.contact === 'string' ? input.contact.trim() : '';
  const guests = typeof input.guests === 'string' ? input.guests.trim() : '';
  const preferredTime =
    typeof input.preferredTime === 'string' ? input.preferredTime.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  if (name.length < 2 || name.length > 80) {
    return { valid: false, error: 'Please enter your name (2 to 80 characters).' };
  }

  const digitsOnly = contact.replace(/\D/g, '');
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const looksLikePhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;
  if (!looksLikeEmail && !looksLikePhone) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit phone number or email address.',
    };
  }

  if (!ALLOWED_GUEST_OPTIONS.has(guests)) {
    return { valid: false, error: 'Please select a valid party size.' };
  }

  if (!ALLOWED_TIME_OPTIONS.has(preferredTime)) {
    return { valid: false, error: 'Please select a valid visiting time window.' };
  }

  if (message.length > 500) {
    return { valid: false, error: 'Note must be 500 characters or fewer.' };
  }

  return {
    valid: true,
    data: { name, contact, guests, preferredTime, message },
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/enquiries/auth-status', (_req, res) => {
    const envConfigured = Boolean(process.env.OWNER_PASSCODE?.trim());
    const ownerClaimed = envConfigured || Boolean(readOwnerAuth());
    res.json({ envConfigured, ownerClaimed });
  });

  app.post('/api/enquiries/claim-owner', (req, res) => {
    const envPasscode = process.env.OWNER_PASSCODE?.trim();
    if (envPasscode) {
      res.status(403).json({
        error: 'Owner passcode is configured in environment settings. Please sign in.',
      });
      return;
    }
    if (readOwnerAuth()) {
      res.status(409).json({
        error: 'An owner passcode has already been claimed. Please sign in.',
      });
      return;
    }

    const rawPasscode =
      req.body && typeof req.body.passcode === 'string' ? req.body.passcode.trim() : '';
    if (rawPasscode.length < 8 || rawPasscode.length > 64) {
      res.status(400).json({
        error: 'Choose a passcode between 8 and 64 characters.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(rawPasscode, salt);
    ensureDataDir();
    fs.writeFileSync(
      OWNER_AUTH_FILE,
      JSON.stringify({ salt, hash, claimedAt: new Date().toISOString() }, null, 2),
      'utf8'
    );

    const token = issueSessionToken();
    res.status(201).json({ token });
  });

  app.post('/api/enquiries/login', (req, res) => {
    const rawPasscode =
      req.body && typeof req.body.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!rawPasscode) {
      res.status(400).json({ error: 'Please enter the owner passcode.' });
      return;
    }

    const envPasscode = process.env.OWNER_PASSCODE?.trim();
    if (envPasscode) {
      if (!safeCompareStrings(rawPasscode, envPasscode)) {
        res.status(401).json({ error: 'Incorrect owner passcode.' });
        return;
      }
      res.json({ token: issueSessionToken() });
      return;
    }

    const stored = readOwnerAuth();
    if (!stored) {
      res.status(404).json({
        error: 'No owner passcode has been set yet. Claim your passcode first.',
      });
      return;
    }

    const candidateHash = hashPasscode(rawPasscode, stored.salt);
    if (!safeCompareStrings(candidateHash, stored.hash)) {
      res.status(401).json({ error: 'Incorrect owner passcode.' });
      return;
    }

    res.json({ token: issueSessionToken() });
  });

  app.post('/api/enquiries', async (req, res) => {
    const validation = validateEnquiryBody(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const record: EnquiryRecord = {
      id: `CAF-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      ...validation.data,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    const existing = readEnquiries();
    existing.unshift(record);
    writeEnquiries(existing.slice(0, 500));

    const delivery = await forwardEnquiryExternally(record);

    res.status(201).json({
      ok: true,
      enquiry: {
        id: record.id,
        name: record.name,
        guests: record.guests,
        preferredTime: record.preferredTime,
        createdAt: record.createdAt,
      },
      delivery: {
        inboxSaved: true,
        emailSent: delivery.emailSent,
        webhookSent: delivery.webhookSent,
      },
    });
  });

  app.get('/api/enquiries', requireOwnerAuth, (_req, res) => {
    const items = readEnquiries();
    res.json({ enquiries: items });
  });

  app.patch('/api/enquiries/:id', requireOwnerAuth, (req, res) => {
    const id = req.params.id;
    const status = req.body && typeof req.body.status === 'string' ? req.body.status : '';
    if (!ALLOWED_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid enquiry status.' });
      return;
    }

    const items = readEnquiries();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }

    items[index] = {
      ...items[index],
      status: status as EnquiryRecord['status'],
    };
    writeEnquiries(items);
    res.json({ enquiry: items[index] });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CAFFEINE server running on http://localhost:${PORT}`);
  });
}

startServer();
