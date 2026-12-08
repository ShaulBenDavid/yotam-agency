import React from 'react';
import type { StaticImageData } from 'next/image';

interface PageBackdropProps {
  desktop: StaticImageData;
  mobile: StaticImageData;
  overlay: string;
  objectPosition?: string;
}

// Full-bleed background photo with a separate mobile crop and a tint overlay.
// Images are pre-optimized static files, so no image optimization service is used.
export const PageBackdrop = ({
  desktop,
  mobile,
  overlay,
  objectPosition = 'center',
}: PageBackdropProps): JSX.Element => (
  <div aria-hidden className="absolute inset-0 -z-10">
    <picture className="block h-full w-full">
      <source media="(max-width: 767px)" srcSet={mobile.src} />
      <img
        src={desktop.src}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
        style={{ objectPosition }}
      />
    </picture>
    <div className="absolute inset-0" style={{ background: overlay }} />
  </div>
);
