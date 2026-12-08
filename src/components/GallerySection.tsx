import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/cafeData';
import { ImageWithFallback } from './ImageWithFallback';

type GalleryFilter = 'All' | GalleryPhoto['category'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Ambience',
  'Coffee & Drinks',
  'Kitchen',
  'Desserts',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === filter);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F2EAE0] border-b border-[#231710]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#9A5526] font-semibold mb-3">
              Coffee &amp; Dining Moodboard
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#231710] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Moments Around the Table
            </h2>
            <p className="text-sm text-[#5C493E] mt-2 leading-relaxed">
              Illustrative royalty-free coffee, food, and dessert photography (Unsplash) — genuine
              photographs of Caffeine, Aligarh can replace any tile at any time.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86B35] ${
                    isSelected
                      ? 'bg-[#231710] text-[#FAF6F0]'
                      : 'bg-[#FAF6F0] text-[#4E3B30] border border-[#231710]/10 hover:bg-[#EAE0D2]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${photo.title} in full screen`}
              className={`group relative text-left rounded-2xl overflow-hidden bg-[#E6DACA] border border-[#231710]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86B35] ${
                photo.featuredSpan && filter === 'All'
                  ? 'lg:col-span-2 aspect-[16/10]'
                  : 'aspect-[4/3]'
              }`}
            >
              <ImageWithFallback
                src={photo.imageSrc}
                alt={photo.imageAlt}
                fallbackTitle={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#170F0A]/85 via-[#170F0A]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#FAF6F0]/90 text-[#231710] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF6F0]">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C5A3] font-medium mb-1">
                  {photo.category} · Illustrative Photo
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#EAE0D2]/90 line-clamp-2 mt-1 max-w-lg">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#140D09]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#FAF6F0] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#231710]/10">
              <div className="text-xs sm:text-sm text-[#5C493E] font-medium">
                <span>{activePhoto.category}</span>
                <span aria-hidden="true" className="mx-2 text-[#B86B35]">·</span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {visiblePhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery viewer"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#231710] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1A110B] aspect-[16/10] max-h-[68vh] w-full flex items-center justify-center">
              <ImageWithFallback
                src={activePhoto.imageSrc}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#FAF6F0]/90 text-[#231710] hover:bg-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#FAF6F0]/90 text-[#231710] hover:bg-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-serif text-2xl font-semibold text-[#231710]">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-[#5C493E] mt-1">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
