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
  <section className="relative isolate flex min-h-[440px] w-full items-end bg-primary-950 tb:min-h-[560px]">
    {image ? (
      <PageBackdrop
        desktop={image.desktop}
        mobile={image.mobile}
        objectPosition={image.position}
        overlay="linear-gradient(180deg, rgba(8,14,32,0.35) 0%, rgba(8,14,32,0.25) 45%, rgba(8,14,32,0.72) 100%)"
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
        <div className="absolute inset-0 bg-gradient-to-b from-primary-950/35 via-primary-950/30 to-primary-950/80" />
      </div>
    )}
    <div
      className="ds-container pb-12 pt-24 text-white tb:pb-16"
      style={textShadow}
    >
      {!!breadcrumbs?.length && (
        <nav aria-label="פירורי לחם" className="mb-4 text-sm text-white/85">
          <ol className="flex flex-wrap items-center gap-2">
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
        <p className="mt-4 max-w-[620px] text-base leading-relaxed text-white/90 tb:text-lg">
          {subtitle}
        </p>
      )}
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </div>
  </section>
);
