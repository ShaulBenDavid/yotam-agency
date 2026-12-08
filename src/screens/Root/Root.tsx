import Link from 'next/link';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import ToriiImage from '@/screens/JapanPlaningTrip/jpConsImg.jpg';
import { CitiesSection } from '@/features/CountryPage/CitiesSection';
import { type CityLinkType } from '@/sanity/queries/city';
import type { ImageLinkProps } from '@/components/ImageLink/ImageLink';
import { Routes } from '@/routes';
import { forUrl } from '@/sanity/sanity.utils';
import { TrustStrip } from '@/features/TrustStrip';
import { ReviewsSection } from '@/features/ReviewsSection';
import { TeamSection } from '@/features/TeamSection';
import { ItinerarySample } from '@/features/ItinerarySample';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';
import { ShareWithFriends } from '../../features/ShareWithFriends';
import { HomeHero } from './components/HomeHero';
import { Services } from './components/Services';
import { HomeContact } from './components/HomeContact';

interface RootProps {
  cities?: CityLinkType[];
}

export const Root = ({ cities }: RootProps): JSX.Element => {
  const transformedCitiesLink = cities?.map(
    ({ slug: cSlug, mainImage, country, title }): ImageLinkProps => ({
      title: title,
      href: `/${Routes.COUNTRY}/${country}/${cSlug.current}/`,
      // Request a card-sized image from the Sanity CDN instead of the full
      // original (up to ~6 MB each). Same CDN, no Vercel image optimization.
      image: forUrl(mainImage)
        .width(800)
        .height(600)
        .fit('crop')
        .auto('format')
        .quality(75)
        .url(),
    })
  );

  return (
    <div className="flex flex-col">
      <HomeHero />
      <TrustStrip />
      <ReviewsSection />
      <Services />
      {!!transformedCitiesLink?.length && (
        <CitiesSection
          countryName="יפן"
          cities={transformedCitiesLink}
          eyebrow="השראה"
          title="לאן אפשר לטייל ביפן"
          align="start"
          action={
            <Link
              href={`/${Routes.COUNTRY}/japan`}
              className="font-bold text-primary-950 hover:text-accent"
            >
              לכל היעדים ←
            </Link>
          }
        />
      )}
      <TeamSection tone="surface" />
      <ItinerarySample
        variant="list"
        eyebrow="מה מקבלים"
        title="ככה נראה הטיול שלכם על הנייר"
        backgroundImage={ToriiImage.src}
        action={
          <a
            href={`/${Routes.JAPAN_PLANING_TRIP}`}
            className={twMerge(pillBaseClassName, pillVariantClassNames.onDark)}
          >
            לכל הפרטים על תכנון הטיול
          </a>
        }
      />
      <HomeContact />
      <ShareWithFriends />
    </div>
  );
};
