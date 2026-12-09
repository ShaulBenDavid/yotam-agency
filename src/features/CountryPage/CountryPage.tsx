import React from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { MdOutlineAttractions } from 'react-icons/md';
import { LuBookOpenText } from 'react-icons/lu';
import { CityLinkType } from '@/sanity/queries/city';
import { forUrl } from '@/sanity/sanity.utils';
import { Routes } from '@/routes';
import { ShareWithFriends } from '../ShareWithFriends';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';
import { DestinationCard } from '@/components/DestinationCard';
import { DestinationHero } from '@/features/DestinationHero';
import { ContactUs } from '@/features/ContactUs';
import { PageBackdrop } from '@/components/PageBackdrop';
import { ButtonLink, ButtonLinkVariants } from '@/components/ButtonLink';
import {
  getDestinationImages,
  japanHero,
  type HeroImage,
} from '@/constants/destinationImages';
import { stripDecorativeEmojis } from '@/utils';

const infoCardClassName =
  'ds-card-interactive group flex items-center gap-4 p-5 tb:p-6';

interface CountryPageProps {
  name: string;
  description: string;
  image: string;
  slug: string;
  cities?: CityLinkType[];
}

export const CountryPage = ({
  name,
  description,
  image,
  slug,
  cities,
}: CountryPageProps): JSX.Element => {
  const heroImage: HeroImage | undefined =
    slug === Routes.JAPAN ? japanHero : undefined;

  const destinations = cities?.map(
    ({ slug: cSlug, mainImage, country, title }) => ({
      title,
      href: `/${Routes.COUNTRY}/${country}/${cSlug.current}/`,
      // A local, higher-quality photo where the CMS one is low-resolution;
      // otherwise a card-sized crop from the Sanity CDN, not the original.
      image:
        getDestinationImages(cSlug.current)?.card?.src ??
        forUrl(mainImage)
          .width(900)
          .height(900)
          .fit('crop')
          .auto('format')
          .quality(75)
          .url(),
    })
  );

  return (
    <div className="flex flex-col" tabIndex={-1} id={slug}>
      <DestinationHero
        title={`יעדים ב${name}`}
        eyebrow="מדריך יעדים"
        subtitle="ערים, כפרים ואזורים שכדאי להכיר לפני שבונים את הטיול."
        image={heroImage}
        fallbackImage={image}
        breadcrumbs={[{ name: 'בית', href: '/' }, { name }]}
      >
        <ButtonLink
          href={`#${slug}-destinations`}
          variant={ButtonLinkVariants.ON_DARK}
        >
          לכל היעדים
        </ButtonLink>
        <ButtonLink
          href={`/${Routes.JAPAN_PLANING_TRIP}`}
          variant={ButtonLinkVariants.ON_DARK_OUTLINE}
        >
          תכנון טיול בהתאמה אישית
        </ButtonLink>
      </DestinationHero>

      <Section width="prose" className="pb-0 tb:pb-0">
        <p className="ds-body whitespace-pre-line text-[17px] tb:text-lg">
          {stripDecorativeEmojis(description)}
        </p>
      </Section>

      {!!destinations?.length && (
        <Section id={`${slug}-destinations`}>
          <SectionHeader
            eyebrow="לאן נוסעים"
            title={`היעדים שלנו ב${name}`}
            subtitle="בחרו יעד כדי לקרוא עליו ולראות אטרקציות מומלצות."
          />
          <ul className="grid grid-cols-2 gap-3 tb:grid-cols-3 tb:gap-6">
            {destinations.map((destination, index) => {
              // On phones (two columns) an odd last card spans the full row.
              const isWideOnMobile =
                destinations.length % 2 === 1 &&
                index === destinations.length - 1;
              return (
                <li
                  key={destination.href}
                  className={isWideOnMobile ? 'max-tb:col-span-2' : undefined}
                >
                  <DestinationCard
                    {...destination}
                    priority={index < 3}
                    className={
                      isWideOnMobile ? 'max-tb:aspect-[16/10]' : undefined
                    }
                  />
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <Section tone="tint">
        <SectionHeader eyebrow="עוד מידע" title="להמשיך לתכנן" />
        <div className="mx-auto grid max-w-content grid-cols-1 gap-4 tb:grid-cols-2 tb:gap-6">
          <Link
            href={`${slug}/${Routes.ATTRACTIONS}`}
            className={infoCardClassName}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint text-primary-950">
              <MdOutlineAttractions aria-hidden size={26} />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-lg font-extrabold text-ink">אטרקציות</span>
              <span className="ds-muted">מה שווה לראות בכל יעד</span>
            </span>
            <FaArrowLeft
              aria-hidden
              size={13}
              className="text-ink-muted transition group-hover:-translate-x-1 group-hover:text-primary-950"
            />
          </Link>
          <Link href={`${slug}/${Routes.BLOG}`} className={infoCardClassName}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint text-primary-950">
              <LuBookOpenText aria-hidden size={24} />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-lg font-extrabold text-ink">
                מדריכים ובלוג
              </span>
              <span className="ds-muted">מידע וטיפים לתכנון הטיול</span>
            </span>
            <FaArrowLeft
              aria-hidden
              size={13}
              className="text-ink-muted transition group-hover:-translate-x-1 group-hover:text-primary-950"
            />
          </Link>
        </div>
      </Section>

      {heroImage && (
        <div className="relative isolate bg-primary-950">
          <PageBackdrop
            desktop={heroImage.desktop}
            mobile={heroImage.mobile}
            overlay="rgba(8, 14, 32, 0.62)"
          />
          <div style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}>
            <ContactUs onImage title="רוצים שנבנה לכם את הטיול?" />
          </div>
        </div>
      )}
      <ShareWithFriends url={`/${Routes.COUNTRY}/${slug}`} />
    </div>
  );
};
