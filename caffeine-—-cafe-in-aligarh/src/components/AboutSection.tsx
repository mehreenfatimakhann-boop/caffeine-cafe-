import { CAFE_IMAGES } from '../data/cafeData';
import { ImageWithFallback } from './ImageWithFallback';

const PILLARS = [
  {
    index: '01.',
    title: 'Hand-Crafted Coffee & Cold Brews',
    description:
      'Hot espresso pours, cold brews, Irish cold coffee, boba bliss, and refreshing mojitos prepared to order.',
  },
  {
    index: '02.',
    title: 'Kitchen, Burgers & Bakery',
    description:
      'Big-boy burgers, hand-crafted pizzas, cheesy pasta, crispy snacks, cake slices, and celebration bento cakes.',
  },
  {
    index: '03.',
    title: 'A Welcoming Space in Aligarh',
    description:
      'Located at Shop No. 1, Square Tower on Marris Road, Begpur—crafted for relaxed meetups and daily coffee breaks.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#231710]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Story & Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#9A5526] font-semibold mb-3">
                Our Story · Begpur, Aligarh
              </p>

              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#231710] leading-[1.12] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Warm hospitality, thoughtful pours, and time well spent.
              </h2>

              <div className="space-y-4 text-[#4E3B30] text-base leading-relaxed max-w-prose">
                <p>
                  Nestled at Shop No. 1, Square Tower on Marris Road in Begpur, Caffeine brings a
                  modern specialty café atmosphere to Aligarh. Built around the simple belief that
                  great coffee pairs best with unhurried company, our space welcomes morning
                  readers, afternoon catch-ups, and evening dining alike.
                </p>
                <p>
                  From freshly pulled espresso and cold coffee to comforting snacks, hand-crafted
                  pizzas, pasta, and celebration bento cakes, every detail is tailored for everyday
                  comfort without rush.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#231710]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-serif text-xl font-semibold text-[#B86B35] block mb-1.5">
                    {pillar.index}
                  </span>
                  <h3 className="font-sans text-sm font-semibold text-[#231710] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#6D594D] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Illustrative Café Interior Photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#EFE5D8] shadow-sm">
              <ImageWithFallback
                src={CAFE_IMAGES.interior}
                alt="Illustrative warm café seating and ambient interior photography (Unsplash)"
                fallbackTitle="CAFFEINE · ALIGARH"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6D594D]">
              <span>Illustrative café ambience (Unsplash)</span>
              <span>Caffeine · Marris Road, Aligarh</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
