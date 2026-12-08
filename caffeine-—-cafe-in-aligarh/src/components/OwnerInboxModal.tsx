import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Lock, RefreshCw, X } from 'lucide-react';

interface OwnerInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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

export function OwnerInboxModal({ isOpen, onClose }: OwnerInboxModalProps) {
  const [token, setToken] = useState<string | null>(null);
  const [ownerClaimed, setOwnerClaimed] = useState<boolean | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);

  const fetchAuthStatus = async () => {
    try {
      const resp = await fetch('/api/enquiries/auth-status');
      if (resp.ok) {
        const data = (await resp.json()) as { ownerClaimed?: boolean };
        setOwnerClaimed(Boolean(data.ownerClaimed));
      }
    } catch {
      setOwnerClaimed(true);
    }
  };

  const fetchEnquiries = async (authToken: string) => {
    setIsLoading(true);
    try {
      const resp = await fetch('/api/enquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (resp.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (resp.ok) {
        const data = (await resp.json()) as { enquiries?: EnquiryRecord[] };
        setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    if (!token) {
      fetchAuthStatus();
    } else {
      fetchEnquiries(token);
    }
  }, [isOpen, token]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const trimmed = passcode.trim();
    if (!trimmed) {
      setAuthError('Please enter a passcode.');
      return;
    }

    setIsLoading(true);
    try {
      const endpoint =
        ownerClaimed === false
          ? '/api/enquiries/claim-owner'
          : '/api/enquiries/login';
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });

      const data = (await resp.json().catch(() => null)) as {
        token?: string;
        error?: string;
      } | null;

      if (!resp.ok || !data?.token) {
        setAuthError(data?.error || 'Authentication failed.');
        return;
      }

      setToken(data.token);
      setPasscode('');
      setOwnerClaimed(true);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    nextStatus: EnquiryRecord['status']
  ) => {
    if (!token) return;
    const resp = await fetch(`/api/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (resp.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Caffeine Owner Enquiries Inbox"
      className="fixed inset-0 z-50 bg-[#140D09]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] bg-[#FAF6F0] rounded-2xl border border-[#231710]/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#231710]/10 flex items-center justify-between bg-[#F2EAE0]">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#231710]">
              Owner Enquiries Inbox
            </h3>
            <p className="text-xs text-[#6D594D]">
              View and manage table &amp; café enquiries submitted on this website.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close owner inbox"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#231710] hover:bg-[#E6DACA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!token ? (
            <form onSubmit={handleAuthSubmit} className="max-w-md mx-auto py-6 space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#B86B35]/15 text-[#9A5526] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-2xl font-semibold text-[#231710]">
                {ownerClaimed === false
                  ? 'Set Up Your Owner Passcode'
                  : 'Owner Sign-In'}
              </h4>
              <p className="text-sm text-[#5C493E] leading-relaxed">
                {ownerClaimed === false
                  ? 'Create an owner passcode (minimum 8 characters) to protect and access customer enquiries.'
                  : 'Enter your owner passcode (or configured OWNER_PASSCODE secret) to view submitted enquiries.'}
              </p>

              <div>
                <label
                  htmlFor="owner-passcode"
                  className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                >
                  Passcode
                </label>
                <input
                  id="owner-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={
                    ownerClaimed === false ? 'Create 8+ character passcode' : 'Enter passcode'
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F2EAE0] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:border-[#B86B35]"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-[#9A2F1C]">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#231710] text-[#FAF6F0] text-sm font-semibold hover:bg-[#3B261A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isLoading
                  ? 'Verifying...'
                  : ownerClaimed === false
                  ? 'Save Passcode & Open Inbox'
                  : 'Unlock Enquiries Inbox'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#231710]/10">
                <span className="text-xs font-medium text-[#5C493E] tabular-nums">
                  {enquiries.length} {enquiries.length === 1 ? 'enquiry' : 'enquiries'} received
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fetchEnquiries(token)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#231710]/15 text-xs font-semibold text-[#231710] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setToken(null)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#6D594D] hover:text-[#231710] cursor-pointer"
                  >
                    Lock Inbox
                  </button>
                </div>
              </div>

              {enquiries.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#6D594D]">
                  No enquiries submitted yet. Any submission from the Contact form will appear here.
                </div>
              ) : (
                <div className="space-y-3">
                  {enquiries.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#F2EAE0] border border-[#231710]/10 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#9A5526]">
                            {item.id}
                          </span>
                          <span aria-hidden="true" className="text-[#231710]/30">·</span>
                          <span className="font-semibold text-[#231710] text-sm">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#6D594D] tabular-nums">
                          {new Date(item.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="text-xs text-[#4E3B30] flex flex-wrap gap-x-4 gap-y-1">
                        <span>Contact: {item.contact}</span>
                        <span>Party: {item.guests}</span>
                        <span>Window: {item.preferredTime}</span>
                      </div>

                      {item.message && (
                        <p className="text-sm text-[#231710] bg-[#FAF6F0] rounded-lg px-3 py-2 border border-[#231710]/8">
                          {item.message}
                        </p>
                      )}

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C493E]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9A5526]" />
                          <span>Status: {item.status}</span>
                        </span>

                        <div className="flex items-center gap-1.5">
                          {(['new', 'reviewed', 'confirmed'] as const).map((statusOption) => (
                            <button
                              key={statusOption}
                              type="button"
                              onClick={() => handleStatusChange(item.id, statusOption)}
                              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                                item.status === statusOption
                                  ? 'bg-[#231710] text-[#FAF6F0]'
                                  : 'bg-[#FAF6F0] text-[#5C493E] border border-[#231710]/10 hover:bg-[#EAE0D2]'
                              }`}
                            >
                              {statusOption}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
