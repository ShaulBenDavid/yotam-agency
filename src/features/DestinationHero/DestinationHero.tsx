import React, { type ReactNode } from 'react';
import Link from 'next/link';
import { PageBackdrop } from '@/components/PageBackdrop';
import type { HeroImage } from '@/constants/destinationImages';

interface Crumb {
  name: string;
  href?: string;
}

interface DestinationHeroProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  image?: HeroImage;
  /** Fallback when no local photo exists (e.g. a CMS image URL). */
  fallbackImage?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}

const textShadow = { textShadow: '0 2px 18px rgba(0,0,0,0.45)' };

// Full-bleed photo header shared by the destinations page and every
// destination page; same visual language as the about-us / contact-us headers.
export const DestinationHero = ({
  title,
  eyebrow,
  subtitle,
  image,
  fallbackImage,
  breadcrumbs,
  children,
}: DestinationHeroProps): JSX.Element => (
  <section className="relative isolate flex min-h-[460px] w-full items-center justify-center bg-primary-950 tb:min-h-[580px]">
    {image ? (
      <PageBackdrop
        desktop={image.desktop}
        mobile={image.mobile}
        objectPosition={image.position}
        overlay="radial-gradient(ellipse at center, rgba(8,14,32,0.55) 0%, rgba(8,14,32,0.38) 55%, rgba(8,14,32,0.25) 100%), linear-gradient(180deg, rgba(8,14,32,0.25) 0%, rgba(8,14,32,0) 30%, rgba(8,14,32,0.35) 100%)"
      />
    ) : (
      <div aria-hidden className="absolute inset-0 -z-10">
        {fallbackImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fallbackImage}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-primary-950/50" />
      </div>
    )}
    <div
      className="ds-container flex flex-col items-center py-16 text-center text-white tb:py-20"
      style={textShadow}
    >
      {!!breadcrumbs?.length && (
        <nav aria-label="פירורי לחם" className="mb-4 text-sm text-white/85">
          <ol className="flex flex-wrap items-center justify-center gap-2">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.name} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden>/</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-white hover:underline"
                  >
                    {crumb.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-bold text-white">
                    {crumb.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {eyebrow && (
        <p className="mb-2 text-[13px] font-bold tracking-[2px] text-white/90">
          {eyebrow}
        </p>
      )}
      <h1 className="text-[clamp(36px,6vw,64px)] font-extrabold leading-[1.1]">
        {title}
      </h1>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-[620px] text-base leading-relaxed text-white/90 tb:text-lg">
          {subtitle}
        </p>
      )}
      {children && (
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      )}
    </div>
  </section>
);
