import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'CAFFEINE',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D8] via-[#E8DAC8] to-[#DFCEB8] text-[#3B261A] p-6 text-center ${className}`}
      >
        <Coffee className="w-8 h-8 text-[#9A5526] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-lg font-semibold tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
