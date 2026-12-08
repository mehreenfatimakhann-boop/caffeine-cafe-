import { Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface FooterProps {
  onOpenOwnerInbox: () => void;
}

export function Footer({ onOpenOwnerInbox }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B120C] text-[#FAF6F0] border-t border-[#FAF6F0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF6F0]/12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="font-serif text-3xl font-semibold tracking-[0.14em] text-[#FAF6F0] inline-block"
            >
              CAFFEINE
            </a>
            <p className="font-serif italic text-lg text-[#E6C5A3]">
              “{CAFE_INFO.tagline}”
            </p>
            <p className="text-sm text-[#CFC2B4] leading-relaxed max-w-sm">
              Your neighborhood café at Shop No. 1, Square Tower, Marris Road, Begpur,
              Aligarh—serving coffee, cold brews, burgers, pizzas, pasta, and bakery treats.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C5A3] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD4C8]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#specials" className="hover:text-white transition-colors">
                  House Specials
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Map
                </a>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C5A3]">
              Visit Us
            </h3>
            <div className="space-y-2.5 text-sm text-[#DFD4C8]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B86B35] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B86B35] shrink-0" />
                <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
              </p>
            </div>
            <div className="pt-1 text-xs text-[#BFB1A3] space-y-1">
              <p className="font-semibold text-[#FAF6F0] tabular-nums">
                Hours: {CAFE_INFO.hoursDisplay} Daily
              </p>
              <p>{CAFE_INFO.hoursNote}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CAFE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B86B35] text-[#FAF6F0] text-xs font-semibold hover:bg-[#9A5526] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Caffeine Instagram"
                className="w-9 h-9 rounded-lg border border-[#FAF6F0]/15 text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1B120C] transition-colors flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89889]">
          <p>© {year} Caffeine · Aligarh, Uttar Pradesh · Sample Project Prices – Not Actual Cafe Rates.</p>
          <button
            type="button"
            onClick={onOpenOwnerInbox}
            className="text-[#CFC2B4] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
          >
            Owner Enquiries Inbox
          </button>
        </div>
      </div>
    </footer>
  );
}
