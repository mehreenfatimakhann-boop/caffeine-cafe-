import { ArrowUpRight } from 'lucide-react';
import { MenuCategoryId, SPECIALS } from '../data/cafeData';
import { ImageWithFallback } from './ImageWithFallback';

interface SpecialsSectionProps {
  onExploreCategory: (category: MenuCategoryId) => void;
}

export function SpecialsSection({ onExploreCategory }: SpecialsSectionProps) {
  return (
    <section id="specials" className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#231710]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#9A5526] font-semibold mb-3">
              Signature Highlights
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#231710] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              House Specials &amp; Pairings
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C493E] max-w-md leading-relaxed">
            Featured pours, kitchen classics, and bakery treats from Caffeine Aligarh, paired with
            illustrative food and coffee photography.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPECIALS.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-[#F2EAE0] border border-[#231710]/10 transition-transform duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6DACA]">
                <ImageWithFallback
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#9A5526] font-medium mb-2">
                    <span>{item.kicker}</span>
                    <span className="text-[#231710] font-semibold tabular-nums whitespace-nowrap">
                      {item.priceText} · Sample Price
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710] leading-snug mb-3">
                    {item.name}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5C493E] leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#231710]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#6D594D]">{item.pairingNote}</span>

                  <button
                    type="button"
                    onClick={() => onExploreCategory(item.category)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#231710] hover:text-[#9A5526] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B86B35]"
                  >
                    <span>Explore in Menu</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
