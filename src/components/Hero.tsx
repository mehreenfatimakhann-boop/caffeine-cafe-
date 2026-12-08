import { ArrowDownRight, MapPin } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { ImageWithFallback } from './ImageWithFallback';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-end md:items-center overflow-hidden bg-[#1A110B]"
    >
      {/* Full-bleed royalty-free coffee photography (Unsplash) */}
      <ImageWithFallback
        src={CAFE_IMAGES.hero}
        alt="Illustrative barista pouring latte art into espresso cup (Unsplash)"
        fallbackTitle="CAFFEINE · ALIGARH"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim ensuring WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#170F0A]/90 via-[#170F0A]/65 to-[#170F0A]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#170F0A]/85 via-transparent to-[#170F0A]/40"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E6C5A3] font-medium mb-4">
            Square Tower, Marris Road · Begpur, Aligarh
          </p>

          <h1
            className="font-serif text-[#FAF6F0] font-semibold tracking-tight leading-[1.04] mb-5"
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            CAFFEINE
          </h1>

          <p
            className="font-serif italic text-2xl sm:text-3xl text-[#F2DFC8] font-medium leading-snug mb-5"
            style={{ textWrap: 'balance' }}
          >
            “{CAFE_INFO.tagline}”
          </p>

          <p className="text-base sm:text-lg text-[#EAE0D2]/90 leading-relaxed max-w-xl mb-9">
            A calm corner in Aligarh for hand-crafted brews, Irish cold coffee, freshly baked
            bento cakes, burgers, pizzas, and unhurried conversation.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#B86B35] text-[#FAF6F0] text-sm font-semibold tracking-wide hover:bg-[#9A5526] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <span>Explore Menu</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg border border-[#FAF6F0]/45 bg-[#1A110B]/35 backdrop-blur-sm text-[#FAF6F0] text-sm font-semibold tracking-wide hover:bg-[#FAF6F0] hover:text-[#231710] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <MapPin className="w-4 h-4" />
              <span>Visit Us</span>
            </a>
          </div>
        </div>

        {/* Quiet bottom metadata strip */}
        <div className="mt-12 pt-6 border-t border-[#FAF6F0]/15 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm text-[#EAE0D2]/80">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{CAFE_INFO.addressLine1}</span>
            <span aria-hidden="true" className="text-[#B86B35]">·</span>
            <span>Hours {CAFE_INFO.hoursDisplay} (Verify in-store)</span>
            <span aria-hidden="true" className="text-[#B86B35]">·</span>
            <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
          </div>
          <span className="text-xs text-[#EAE0D2]/65">
            Illustrative coffee photography via Unsplash
          </span>
        </div>
      </div>
    </section>
  );
}
