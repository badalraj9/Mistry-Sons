'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: StaticImageData;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClass?: string;
  priority?: boolean;
  darkSurface?: boolean;
  className?: string;
  sizes?: string;
}

export default function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  darkSurface = false,
  className = '',
  sizes = '(max-width: 1024px) 100vw, 50vw',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={className}>
      <div
        className={`rounded-xl p-2 ${
          darkSurface ? 'island-showroom-dark' : 'island-showroom'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-lg ${aspectClass} ${
            darkSurface
              ? 'bg-[#0F1B2E] border border-[#F4F2ED]/10'
              : 'bg-[#E7E2D8] border border-[#1C1F22]/8'
          }`}
        >
          {!hasError ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="object-cover"
            />
          ) : (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center ${
                darkSurface
                  ? 'bg-gradient-to-br from-[#132238] via-[#1A2D48] to-[#0E1929] text-[#F4F2ED]/80'
                  : 'bg-gradient-to-br from-[#E7E2D8] via-[#F4F2ED] to-[#DED8CC] text-[#5B6168]'
              }`}
            >
              <Scissors className="w-6 h-6 opacity-60" aria-hidden="true" />
              <p className="font-serif text-lg">{alt}</p>
            </div>
          )}
        </div>
      </div>

      {caption && (
        <figcaption
          className={`mt-3 text-xs leading-relaxed ${
            darkSurface ? 'text-[#B8C1CE]' : 'text-[#5B6168]'
          }`}
        >
          {figureNumber && (
            <span
              className={`font-serif italic mr-1.5 ${
                darkSurface ? 'text-[#C6A482]' : 'text-[#7A5C43]'
              }`}
            >
              {figureNumber}
            </span>
          )}
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
