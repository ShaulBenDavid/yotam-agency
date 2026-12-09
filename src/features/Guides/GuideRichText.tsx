import React from 'react';
import {
  PortableText,
  type PortableTextBlockComponent,
  type PortableTextReactComponents,
} from '@portabletext/react';
import { forUrl } from '@/sanity/sanity.utils';
import { RichTextComponents } from '@/components/RichTextComponents';
import { headingId } from './guideBody';
import { GUIDE_CONTACT_ID } from './GuideContact';

const components: Partial<PortableTextReactComponents> = {
  ...RichTextComponents,
  types: {
    image: ({ value }) => (
      <figure className="my-2 flex flex-col gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={forUrl(value).width(1400).auto('format').url()}
          alt={value.alt ?? ''}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-2xl object-cover"
        />
        {value.caption && (
          <figcaption className="text-[13px] text-ink-muted">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
    callout: ({ value }) => (
      <aside className="my-2 flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-6 shadow-[0_2px_12px_rgba(7,25,82,0.06)] tb:p-7">
        <p className="text-[13px] font-bold text-accent-strong">
          {value.title || 'טיפ מעשי'}
        </p>
        <p className="text-[17px] leading-[1.8] text-ink-soft">{value.text}</p>
      </aside>
    ),
    guideCta: ({ value }) => (
      <aside className="my-2 flex flex-col gap-4 rounded-2xl bg-primary-950 p-6 text-white tb:flex-row tb:items-center tb:justify-between tb:p-7">
        <p className="text-lg font-bold leading-snug tb:max-w-[460px]">
          {value.text}
        </p>
        <a
          href={`#${GUIDE_CONTACT_ID}`}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center self-start rounded-full bg-accent px-6 font-bold text-white transition-colors hover:bg-accent-strong tb:self-auto"
        >
          לשיחת היכרות
        </a>
      </aside>
    ),
    // Preview-only marker for where one of FlySan's own photos will go.
    photoPlaceholder: ({ value }) => (
      <div className="my-2 flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary-950/25 bg-tint p-6 text-center">
        <p className="text-sm font-bold text-primary-950">מקום לתמונה מקורית</p>
        <p className="max-w-[420px] text-sm text-ink-muted">{value.note}</p>
      </div>
    ),
  },
  block: {
    ...(RichTextComponents.block as Record<string, PortableTextBlockComponent>),
    normal: ({ children }) => (
      <p className="text-[17px] leading-[1.85] text-ink-soft tb:text-lg">
        {children}
      </p>
    ),
    h2: ({ value, children }) => (
      <h2
        id={headingId(value)}
        className="mt-6 scroll-mt-28 text-2xl font-extrabold leading-tight text-ink tb:text-[28px]"
      >
        {children}
      </h2>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? '';
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="font-semibold text-accent-strong underline underline-offset-4 hover:text-primary-950"
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {children}
        </a>
      );
    },
  },
};

interface GuideRichTextProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any[];
}

export const GuideRichText = ({ value }: GuideRichTextProps): JSX.Element => (
  <div className="flex flex-col gap-5">
    <PortableText value={value} components={components} />
  </div>
);
