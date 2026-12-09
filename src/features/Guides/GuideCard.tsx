import React from 'react';
import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import { formatHebrewDate, type Guide } from './guides.data';
import { GuideImg } from './GuideImg';
import { guideHref } from './guideHref';

interface GuideCardProps {
  guide: Guide;
  showExcerpt?: boolean;
  className?: string;
}

export const GuideCard = ({
  guide,
  showExcerpt = true,
  className,
}: GuideCardProps): JSX.Element => (
  <Link
    href={guideHref(guide)}
    className={twMerge(
      'ds-card-interactive group flex h-full flex-col rounded-2xl',
      className
    )}
  >
    <span className="relative block aspect-[16/10] overflow-hidden bg-tint">
      {guide.image && (
        <GuideImg
          image={guide.image}
          decorative
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
    </span>
    <span className="flex flex-1 flex-col gap-2 p-5 tb:p-6">
      {guide.category && (
        <span className="text-[13px] font-bold text-accent-strong">
          {guide.category}
        </span>
      )}
      <span className="text-lg font-extrabold leading-snug text-ink tb:text-xl">
        {guide.title}
      </span>
      {showExcerpt && guide.description && (
        <span className="text-[15px] leading-relaxed text-ink-soft">
          {guide.description}
        </span>
      )}
      <span className="mt-auto pt-2 text-[13px] text-ink-muted">
        עודכן: {formatHebrewDate(guide.updatedAt)}
      </span>
    </span>
  </Link>
);
