import React from 'react';
import Image from 'next/image';
import type { GuideImage } from './guides.data';

interface GuideImgProps {
  image: GuideImage;
  className?: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
}

/** Local (static import) or Sanity CDN image, cropped by its container. */
export const GuideImg = ({
  image,
  className,
  sizes,
  priority = false,
  decorative = false,
}: GuideImgProps): JSX.Element => (
  <Image
    src={image.src}
    alt={decorative ? '' : image.alt}
    fill
    sizes={sizes}
    priority={priority}
    unoptimized={typeof image.src === 'string'}
    className={className ?? 'object-cover'}
  />
);
