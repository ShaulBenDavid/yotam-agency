import React from 'react';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import GuidesBackground from '@/assets/images/guides-bg.webp';
import { PageBackdrop } from '@/components/PageBackdrop';
import { ButtonLink, ButtonLinkVariants } from '@/components/ButtonLink';
import { Section } from '@/components/Section';
import { contactLinks } from '@/constants';
import { GUIDE_CATEGORIES } from '@/constants/guides';
import { Routes } from '@/routes';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';
import { formatHebrewDate, type Guide } from './guides.data';
import { GuideImg } from './GuideImg';
import { GuidesBrowser } from './GuidesBrowser';
import { guideHref } from './guideHref';

interface GuidesIndexProps {
  countryName: string;
  countrySlug: string;
  guides: Guide[];
}

const textShadow = { textShadow: '0 2px 18px rgba(0,0,0,0.35)' };

export const GuidesIndex = ({
  countryName,
  countrySlug,
  guides,
}: GuidesIndexProps): JSX.Element => {
  const featured = guides.find((g) => g.featured) ?? guides[0];
  const rest = guides.filter((g) => g !== featured);
  const categories = GUIDE_CATEGORIES.filter((c) =>
    rest.some((g) => g.category === c)
  );

  return (
    <div className="flex flex-col" id={`${countrySlug}-guides`} tabIndex={-1}>
      <section className="relative isolate w-full bg-primary-950 text-white">
        <PageBackdrop
          desktop={GuidesBackground}
          mobile={GuidesBackground}
          overlay="linear-gradient(rgba(7,25,82,0.72), rgba(7,25,82,0.72))"
        />
        <div
          className="ds-container flex flex-col gap-4 py-16 tb:py-20"
          style={textShadow}
        >
          <nav aria-label="פירורי לחם" className="text-sm text-white/85">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  בית
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={`/${Routes.COUNTRY}/${countrySlug}`}
                  className="hover:text-white hover:underline"
                >
                  {countryName}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-bold text-white">
                מדריכים ל{countryName}
              </li>
            </ol>
          </nav>
          <h1 className="text-[clamp(36px,5.5vw,56px)] font-extrabold leading-[1.1]">
            מדריכים ל{countryName}
          </h1>
          <p className="max-w-[640px] text-base leading-relaxed text-white/90 tb:text-xl">
            מידע מקצועי לתכנון טיול ל{countryName}: מתי לטוס, איפה לישון, איך
            מתניידים ומה חשוב לדעת מראש.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <ButtonLink href="#all-guides" variant={ButtonLinkVariants.ON_DARK}>
              לכל המדריכים
            </ButtonLink>
            <ButtonLink
              href={`/${Routes.JAPAN_PLANING_TRIP}`}
              variant={ButtonLinkVariants.ON_DARK_OUTLINE}
            >
              רוצים שנתכנן בשבילכם?
            </ButtonLink>
          </div>
        </div>
      </section>

      {!featured ? (
        <Section width="prose" innerClassName="text-center">
          <p className="ds-body text-lg">
            המדריכים הראשונים שלנו יעלו בקרוב. בינתיים, מוזמנים לדבר איתנו על
            הטיול שלכם.
          </p>
        </Section>
      ) : (
        <Section className="pb-0 tb:pb-0">
          <article className="ds-card grid overflow-hidden rounded-2xl shadow-[0_2px_16px_rgba(7,25,82,0.07)] md:grid-cols-2">
            <div className="relative aspect-[16/10] bg-tint md:aspect-auto md:min-h-[380px]">
              {featured.image && (
                <GuideImg
                  image={featured.image}
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                />
              )}
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 tb:p-10">
              <p className="text-[13px] font-bold text-accent-strong">
                מדריך מומלץ
                {featured.category ? ` · ${featured.category}` : ''}
              </p>
              <h2 className="text-2xl font-extrabold leading-tight text-ink tb:text-[32px]">
                <Link
                  href={guideHref(featured)}
                  className="hover:text-primary-900"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-base leading-relaxed text-ink-soft tb:text-[17px]">
                {featured.description}
              </p>
              <p className="text-sm text-ink-muted">
                עודכן: {formatHebrewDate(featured.updatedAt)}
              </p>
              <ButtonLink
                href={guideHref(featured)}
                className="mt-2 self-start"
              >
                לקריאת המדריך
              </ButtonLink>
            </div>
          </article>
        </Section>
      )}

      {!!rest.length && (
        <Section id="all-guides" className="scroll-mt-24">
          <div className="mb-6 flex flex-col">
            <p className="ds-eyebrow">כל המדריכים</p>
            <h2 className="ds-h2 text-ink">לפי נושא</h2>
          </div>
          <GuidesBrowser guides={rest} categories={categories} />
        </Section>
      )}

      <Section className="pt-0 tb:pt-0">
        <div className="flex flex-col gap-6 rounded-2xl bg-primary-950 p-7 text-white tb:flex-row tb:items-center tb:justify-between tb:p-11">
          <div className="flex max-w-[560px] flex-col gap-2">
            <h2 className="text-2xl font-extrabold leading-tight tb:text-3xl">
              קראתם, ועדיין יש שאלות על הטיול שלכם?
            </h2>
            <p className="text-base leading-relaxed text-white/85 tb:text-[17px]">
              ספרו לנו מתי אתם טסים ומה חשוב לכם, ונחזור אליכם לשיחת היכרות.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={`/${Routes.CONTACT_US}`}
              className="bg-accent text-white hover:bg-accent-strong"
            >
              לטופס יצירת קשר
            </ButtonLink>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`${pillBaseClassName} ${pillVariantClassNames.onDarkOutline} gap-2`}
            >
              <FaWhatsapp aria-hidden size={18} />
              וואטסאפ
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};
