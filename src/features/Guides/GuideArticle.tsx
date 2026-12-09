import React from 'react';
import Link from 'next/link';
import { HomeContact } from '@/screens/Root/components/HomeContact';
import { Section } from '@/components/Section';
import { Routes } from '@/routes';
import { formatHebrewDate, type Guide } from './guides.data';
import { GuideImg } from './GuideImg';
import { GuideRichText } from './GuideRichText';
import { GuideFaq, GUIDE_FAQ_ID } from './GuideFaq';
import { GuideCard } from './GuideCard';
import { GUIDE_CONTACT_ID } from './GuideContact';
import { guidesIndexHref } from './guideHref';
import { tableOfContents } from './guideBody';

interface GuideArticleProps {
  guide: Guide;
  related: Guide[];
  countryName: string;
}

export const GuideArticle = ({
  guide,
  related,
  countryName,
}: GuideArticleProps): JSX.Element => {
  const toc = [
    ...tableOfContents(guide),
    ...(guide.faq.length ? [{ id: GUIDE_FAQ_ID, title: 'שאלות נפוצות' }] : []),
  ];
  const indexHref = guidesIndexHref(guide.country);

  const tocLinks = (
    <ol className="flex flex-col gap-2.5 text-[15px]">
      {toc.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="text-ink-soft transition-colors hover:text-accent-strong"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div id="page-content" className="flex flex-col">
      <header className="ds-container flex flex-col gap-4 pt-8 tb:pt-12">
        <nav aria-label="פירורי לחם" className="text-sm text-ink-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary-950 hover:underline">
                בית
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/${Routes.COUNTRY}/${guide.country}`}
                className="hover:text-primary-950 hover:underline"
              >
                {countryName}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={indexHref}
                className="hover:text-primary-950 hover:underline"
              >
                מדריכים ל{countryName}
              </Link>
            </li>
          </ol>
        </nav>
        {guide.category && (
          <p className="text-sm font-bold text-accent-strong">
            {guide.category}
          </p>
        )}
        <h1 className="max-w-[900px] text-[clamp(30px,4.6vw,46px)] font-extrabold leading-[1.2] text-ink">
          {guide.title}
        </h1>
        {guide.subtitle && (
          <p className="max-w-[820px] text-lg leading-relaxed text-ink-soft tb:text-xl">
            {guide.subtitle}
          </p>
        )}
        <p className="text-sm text-ink-muted tb:text-[15px]">
          <time dateTime={guide.updatedAt}>
            עודכן: {formatHebrewDate(guide.updatedAt)}
          </time>
          <span aria-hidden> · </span>
          {guide.readingMinutes} דקות קריאה
        </p>
        {guide.image && (
          <figure className="mt-2 flex flex-col gap-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-tint tb:aspect-[21/9]">
              <GuideImg
                image={guide.image}
                priority
                sizes="(min-width: 1200px) 1200px, 100vw"
              />
            </div>
            {guide.image.caption && (
              <figcaption className="text-[13px] text-ink-muted">
                {guide.image.caption}
              </figcaption>
            )}
          </figure>
        )}
      </header>

      <div className="ds-container grid grid-cols-1 gap-10 pt-8 tb:pt-12 md:grid-cols-[260px_minmax(0,1fr)] md:gap-14 lg:grid-cols-[280px_minmax(0,1fr)]">
        <article className="flex min-w-0 max-w-[760px] flex-col gap-6">
          {!!toc.length && (
            <details className="rounded-2xl border border-line bg-surface p-5 md:hidden">
              <summary className="cursor-pointer text-base font-extrabold text-ink">
                בכתבה הזאת
              </summary>
              <div className="pt-4">{tocLinks}</div>
            </details>
          )}

          {!!guide.summary.length && (
            <section
              aria-label="בקצרה"
              className="flex flex-col gap-3 rounded-2xl bg-tint p-6 tb:p-7"
            >
              <p className="text-lg font-extrabold text-ink">בקצרה</p>
              <ul className="flex list-outside list-disc flex-col gap-2 ps-5 text-[17px] leading-[1.75] text-ink-soft marker:text-accent">
                {guide.summary.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          )}

          <GuideRichText value={guide.body} />

          {!!guide.faq.length && <GuideFaq items={guide.faq} />}
        </article>

        <aside className="max-md:hidden md:order-first">
          <div className="sticky top-[calc(var(--header-height)+24px)] flex flex-col gap-5">
            {!!toc.length && (
              <nav
                aria-label="תוכן עניינים"
                className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6"
              >
                <p className="text-base font-extrabold text-ink">בכתבה הזאת</p>
                {tocLinks}
              </nav>
            )}
            <div className="flex flex-col gap-3 rounded-2xl bg-primary-950 p-6 text-white">
              <p className="text-[17px] font-bold leading-snug">
                רוצים שנתכנן איתכם את הטיול?
              </p>
              <a
                href={`#${GUIDE_CONTACT_ID}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-5 font-bold text-white transition-colors hover:bg-accent-strong"
              >
                לשיחת היכרות
              </a>
            </div>
          </div>
        </aside>
      </div>

      {!!related.length && (
        <Section className="pb-0 tb:pb-0">
          <div className="mb-6 flex flex-col">
            <p className="ds-eyebrow">להמשך קריאה</p>
            <h2 className="ds-h2 text-ink">מדריכים קשורים</h2>
          </div>
          <ul className="grid grid-cols-1 gap-6 tb:grid-cols-2 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <GuideCard guide={item} showExcerpt={false} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="mt-12 tb:mt-16">
        <HomeContact />
      </div>
    </div>
  );
};
