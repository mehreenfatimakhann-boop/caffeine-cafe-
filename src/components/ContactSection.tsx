import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Inbox,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

type MapMode = 'neighborhood' | 'directions';

interface ContactSectionProps {
  onOpenOwnerInbox: () => void;
}

interface SubmissionReceipt {
  id: string;
  name: string;
  guests: string;
  preferredTime: string;
  createdAt: string;
  emailSent: boolean;
  webhookSent: boolean;
}

export function ContactSection({ onOpenOwnerInbox }: ContactSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [mapMode, setMapMode] = useState<MapMode>('neighborhood');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [preferredTime, setPreferredTime] = useState('Evening (6 PM – 9 PM)');
  const [message, setMessage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    contact?: string;
    message?: string;
  }>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: { name?: string; contact?: string; message?: string } = {};
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }

    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const looksLikePhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;
    if (!looksLikeEmail && !looksLikePhone) {
      errors.contact = 'Enter a valid 10-digit phone number or email address.';
    }

    if (trimmedMessage.length > 500) {
      errors.message = 'Note must be 500 characters or fewer.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          guests,
          preferredTime,
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        enquiry?: {
          id: string;
          name: string;
          guests: string;
          preferredTime: string;
          createdAt: string;
        };
        delivery?: {
          inboxSaved?: boolean;
          emailSent?: boolean;
          webhookSent?: boolean;
        };
      } | null;

      if (!response.ok || !payload?.ok || !payload.enquiry) {
        setSubmitError(
          payload?.error ||
            'Unable to deliver your enquiry right now. Please try again in a moment.'
        );
        return;
      }

      setReceipt({
        id: payload.enquiry.id,
        name: payload.enquiry.name,
        guests: payload.enquiry.guests,
        preferredTime: payload.enquiry.preferredTime,
        createdAt: payload.enquiry.createdAt,
        emailSent: Boolean(payload.delivery?.emailSent),
        webhookSent: Boolean(payload.delivery?.webhookSent),
      });
      setName('');
      setContact('');
      setMessage('');
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Could not reach the enquiry server. Make sure the backend server is running and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.18em] uppercase text-[#9A5526] font-semibold mb-3">
            Visit &amp; Connect
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#231710] leading-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Find Caffeine at Square Tower
          </h2>
          <p className="text-sm sm:text-base text-[#5C493E] leading-relaxed">
            Located at Shop No. 1, Square Tower on Marris Road, Begpur, Aligarh. Use the directions
            link below or send a table enquiry directly to the café inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact Details + Google Maps Location & Directions */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Contact Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Address */}
              <div className="rounded-2xl bg-[#F2EAE0] border border-[#231710]/10 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#9A5526] mb-2.5">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Address
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#231710] mb-1">Caffeine</p>
                  <p className="text-xs text-[#5C493E] leading-relaxed">
                    {CAFE_INFO.addressLine1}
                    <br />
                    {CAFE_INFO.addressLine2}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#231710] hover:text-[#9A5526] transition-colors cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9A5526]" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {/* Masked Phone */}
              <div className="rounded-2xl bg-[#F2EAE0] border border-[#231710]/10 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#9A5526] mb-2.5">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Phone
                    </span>
                  </div>
                  <p className="text-base font-semibold text-[#231710] tabular-nums mb-1">
                    {CAFE_INFO.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#5C493E] leading-relaxed">
                    Contact number masked for privacy. Use the enquiry form to reach the café.
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-medium text-[#7A6456]">
                  Placeholder Contact Line
                </span>
              </div>

              {/* Verified Opening Hours */}
              <div className="rounded-2xl bg-[#F2EAE0] border border-[#231710]/10 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#9A5526] mb-2.5">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Hours
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#231710] tabular-nums mb-1">
                    {CAFE_INFO.hoursDisplay}
                  </p>
                  <p className="text-xs text-[#5C493E]">Monday – Sunday</p>
                </div>
                <p className="mt-4 text-[11px] text-[#7A6456] leading-snug">
                  {CAFE_INFO.hoursNote}
                </p>
              </div>
            </div>

            {/* Google Maps Pin & Get Directions Card */}
            <div className="flex-1 rounded-2xl bg-[#F2EAE0] border border-[#231710]/10 overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#231710]/10 flex flex-wrap items-center justify-between gap-3 bg-[#FAF6F0]">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#231710]">
                    Caffeine · Shop No. 1, Square Tower
                  </h3>
                  <p className="text-xs text-[#6D594D]">
                    Marris Road, Begpur, Aligarh, Uttar Pradesh 202001
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F2EAE0] border border-[#231710]/10">
                  <button
                    type="button"
                    onClick={() => setMapMode('neighborhood')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      mapMode === 'neighborhood'
                        ? 'bg-[#231710] text-[#FAF6F0]'
                        : 'text-[#5C493E] hover:text-[#231710]'
                    }`}
                  >
                    Location Pin
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode('directions')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      mapMode === 'directions'
                        ? 'bg-[#231710] text-[#FAF6F0]'
                        : 'text-[#5C493E] hover:text-[#231710]'
                    }`}
                  >
                    Arrival Guide
                  </button>
                </div>
              </div>

              {mapMode === 'neighborhood' ? (
                <div className="relative flex-1 min-h-[300px] bg-[#ECE2D4] overflow-hidden flex items-center justify-center">
                  {/* Clean Schematic Map pointing specifically to Caffeine, Square Tower, Marris Road */}
                  <svg
                    viewBox="0 0 800 380"
                    className="w-full h-full object-cover"
                    role="img"
                    aria-label="Location guide for Caffeine at Shop No. 1, Square Tower, Marris Road, Begpur, Aligarh"
                  >
                    <rect width="800" height="380" fill="#ECE2D4" />

                    {/* Surrounding blocks */}
                    <rect x="40" y="30" width="180" height="120" rx="10" fill="#E3D6C4" />
                    <rect x="260" y="30" width="240" height="120" rx="10" fill="#E3D6C4" />
                    <rect x="540" y="30" width="220" height="120" rx="10" fill="#E3D6C4" />
                    <rect x="40" y="210" width="200" height="130" rx="10" fill="#E3D6C4" />
                    <rect x="280" y="210" width="220" height="130" rx="10" fill="#E3D6C4" />
                    <rect x="540" y="210" width="220" height="130" rx="10" fill="#E3D6C4" />

                    {/* Cross streets */}
                    <path d="M 240 0 L 240 380" stroke="#FAF6F0" strokeWidth="14" />
                    <path d="M 520 0 L 520 380" stroke="#FAF6F0" strokeWidth="14" />
                    <path d="M 0 340 L 800 340" stroke="#FAF6F0" strokeWidth="10" />

                    {/* Marris Road */}
                    <path
                      d="M 0 180 Q 260 175 400 180 T 800 178"
                      stroke="#FAF6F0"
                      strokeWidth="26"
                      fill="none"
                    />
                    <path
                      d="M 0 180 Q 260 175 400 180 T 800 178"
                      stroke="#D4C2AB"
                      strokeWidth="2"
                      strokeDasharray="8 8"
                      fill="none"
                    />

                    <text
                      x="110"
                      y="184"
                      fill="#6D594D"
                      fontSize="12"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      MARRIS ROAD
                    </text>
                    <text
                      x="580"
                      y="184"
                      fill="#6D594D"
                      fontSize="12"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      BEGPUR · CIVIL LINES
                    </text>

                    {/* Exact Square Tower / Caffeine Pin */}
                    <g transform="translate(395, 160)">
                      <circle cx="0" cy="0" r="36" fill="#B86B35" opacity="0.18" />
                      <circle cx="0" cy="0" r="18" fill="#231710" />
                      <circle cx="0" cy="0" r="7" fill="#FAF6F0" />
                      <rect
                        x="-115"
                        y="-66"
                        width="230"
                        height="42"
                        rx="8"
                        fill="#231710"
                      />
                      <text
                        x="0"
                        y="-47"
                        textAnchor="middle"
                        fill="#FAF6F0"
                        fontSize="12"
                        fontWeight="700"
                        letterSpacing="1.3"
                      >
                        CAFFEINE · SQUARE TOWER
                      </text>
                      <text
                        x="0"
                        y="-33"
                        textAnchor="middle"
                        fill="#E6C5A3"
                        fontSize="10"
                      >
                        Shop No. 1, Marris Road, Begpur
                      </text>
                    </g>
                  </svg>

                  {/* Action Bar */}
                  <div className="absolute bottom-4 right-4 left-4 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={CAFE_INFO.mapsPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#FAF6F0]/95 border border-[#231710]/15 text-xs font-semibold text-[#231710] hover:bg-white shadow-sm transition-colors"
                    >
                      <span>View Caffeine on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={CAFE_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#B86B35] text-[#FAF6F0] text-xs font-semibold hover:bg-[#9A5526] transition-colors shadow-sm"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between bg-[#F2EAE0]">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#231710] mb-1">
                        01. Exact Venue Pin
                      </h4>
                      <p className="text-sm text-[#5C493E] leading-relaxed">
                        {CAFE_INFO.fullAddress}. Set inside Square Tower along Marris Road in the
                        Begpur / Civil Lines area of Aligarh.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#231710] mb-1">
                        02. Direct Turn-by-Turn Navigation
                      </h4>
                      <p className="text-sm text-[#5C493E] leading-relaxed">
                        Click Get Directions below to launch Google Maps routed directly to
                        Caffeine at Square Tower, Marris Road from your current location.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#231710]/10 flex flex-wrap items-center gap-3">
                    <a
                      href={CAFE_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#B86B35] text-[#FAF6F0] text-xs font-semibold hover:bg-[#9A5526] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={CAFE_INFO.mapsPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg border border-[#231710]/20 bg-[#FAF6F0] text-[#231710] text-xs font-semibold hover:bg-[#EAE0D2] transition-colors"
                    >
                      <span>Open Place Pin</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Backend Enquiry Form & Social Links */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F2EAE0] border border-[#231710]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710] mb-2">
                Table &amp; Café Enquiry
              </h3>
              <p className="text-sm text-[#5C493E] leading-relaxed mb-6">
                Submit a table or group enquiry directly to the Caffeine owner inbox. Every
                submission is validated and stored on the server.
              </p>

              {receipt ? (
                <div className="rounded-xl bg-[#FAF6F0] border border-[#B86B35]/35 p-6 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#B86B35]/15 text-[#9A5526] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-2xl font-semibold text-[#231710]">
                      Enquiry Received, {receipt.name}
                    </h4>
                  </div>
                  <p className="text-xs font-mono text-[#9A5526] font-semibold">
                    Reference ID: {receipt.id}
                  </p>
                  <p className="text-sm text-[#5C493E] leading-relaxed">
                    Saved for <strong>{receipt.guests}</strong> during{' '}
                    <strong>{receipt.preferredTime}</strong>. Your request is now available in the
                    Caffeine Owner Inbox
                    {receipt.emailSent ? ' and forwarded by email' : ''}
                    {receipt.webhookSent ? ' and webhook' : ''}.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={onOpenOwnerInbox}
                      className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#231710] text-[#FAF6F0] text-xs font-semibold hover:bg-[#3B261A] transition-colors cursor-pointer"
                    >
                      <Inbox className="w-4 h-4" />
                      <span>Owner Enquiries Inbox</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="min-h-[42px] px-4 py-2 rounded-lg border border-[#231710]/20 text-xs font-semibold text-[#231710] hover:bg-[#EAE0D2] transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="visit-name"
                      className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="visit-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="e.g., Aarav Sharma"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7467] focus:outline-none focus:border-[#B86B35]"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-[#9A2F1C]">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="visit-contact"
                      className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                    >
                      Your Phone Number or Email *
                    </label>
                    <input
                      id="visit-contact"
                      name="contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (fieldErrors.contact) {
                          setFieldErrors((prev) => ({ ...prev, contact: undefined }));
                        }
                      }}
                      placeholder="10-digit mobile or name@example.com"
                      aria-invalid={Boolean(fieldErrors.contact)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7467] focus:outline-none focus:border-[#B86B35]"
                    />
                    {fieldErrors.contact && (
                      <p className="mt-1 text-xs text-[#9A2F1C]">{fieldErrors.contact}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="visit-guests"
                        className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                      >
                        Party Size
                      </label>
                      <select
                        id="visit-guests"
                        name="guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:border-[#B86B35]"
                      >
                        <option>1–2 Guests</option>
                        <option>2 Guests</option>
                        <option>3–4 Guests</option>
                        <option>5–8 Guests</option>
                        <option>9+ Guests (Group)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="visit-time"
                        className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                      >
                        Preferred Window
                      </label>
                      <select
                        id="visit-time"
                        name="preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:border-[#B86B35]"
                      >
                        <option>Morning / Lunch (11 AM – 3 PM)</option>
                        <option>Late Afternoon (3 PM – 6 PM)</option>
                        <option>Evening (6 PM – 9 PM)</option>
                        <option>Late Evening (9 PM – 11 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="visit-message"
                      className="block text-xs font-semibold text-[#3B261A] mb-1.5"
                    >
                      Enquiry Note (Optional)
                    </label>
                    <textarea
                      id="visit-message"
                      name="message"
                      rows={3}
                      maxLength={500}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Bento cake pre-order, table seating, or event enquiry..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7467] focus:outline-none focus:border-[#B86B35] resize-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs text-[#9A2F1C]">{fieldErrors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#9A2F1C]/10 border border-[#9A2F1C]/25 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-[#7F2313]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#231710] text-[#FAF6F0] text-sm font-semibold hover:bg-[#3B261A] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Owner Inbox Shortcut & Social Links */}
            <div className="mt-8 pt-6 border-t border-[#231710]/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onOpenOwnerInbox}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B261A] hover:text-[#9A5526] transition-colors cursor-pointer"
              >
                <Inbox className="w-4 h-4" />
                <span>Owner Enquiries Inbox</span>
              </button>

              <div className="flex items-center gap-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Caffeine on Instagram"
                  className="w-10 h-10 rounded-lg bg-[#FAF6F0] border border-[#231710]/12 text-[#231710] hover:bg-[#231710] hover:text-[#FAF6F0] transition-colors flex items-center justify-center"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={CAFE_INFO.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Caffeine Location on Google Maps"
                  className="w-10 h-10 rounded-lg bg-[#FAF6F0] border border-[#231710]/12 text-[#231710] hover:bg-[#231710] hover:text-[#FAF6F0] transition-colors flex items-center justify-center"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
