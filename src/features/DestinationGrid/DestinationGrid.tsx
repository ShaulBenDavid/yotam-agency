import React from 'react';
import { DestinationCard } from '@/components/DestinationCard';
import { getDestinationImages } from '@/constants/destinationImages';
import { Routes } from '@/routes';
import type { CityLinkType } from '@/sanity/queries/city';
import { forUrl } from '@/sanity/sanity.utils';

export interface DestinationCardData {
  title: string;
  href: string;
  image: string;
}

/**
 * One source for destination cards (home page and destinations page), so a
 * destination always shows the same card photo. The card photo is the local
 * one where set, otherwise a card-sized crop of the CMS image. It is chosen
 * to differ from the hero photo inside the destination page.
 */
export const toDestinationCards = (
  cities: CityLinkType[] = []
): DestinationCardData[] =>
  cities.map(({ slug, mainImage, country, title }) => ({
    title,
    href: `/${Routes.COUNTRY}/${country}/${slug.current}/`,
    image:
      getDestinationImages(slug.current)?.card?.src ??
      forUrl(mainImage)
        .width(900)
        .height(900)
        .fit('crop')
        .auto('format')
        .quality(75)
        .url(),
  }));

interface DestinationGridProps {
  destinations: DestinationCardData[];
  /** Load the first cards eagerly (above the fold). */
  eager?: boolean;
}

export const DestinationGrid = ({
  destinations,
  eager = false,
}: DestinationGridProps): JSX.Element => (
  <ul className="grid grid-cols-2 gap-3 tb:grid-cols-3 tb:gap-6">
    {destinations.map((destination, index) => {
      // On phones (two columns) an odd last card spans the full row.
      const isWideOnMobile =
        destinations.length % 2 === 1 && index === destinations.length - 1;
      return (
        <li
          key={destination.href}
          className={isWideOnMobile ? 'max-tb:col-span-2' : undefined}
        >
          <DestinationCard
            {...destination}
            priority={eager && index < 3}
            className={isWideOnMobile ? 'max-tb:aspect-[16/10]' : undefined}
          />
        </li>
      );
    })}
  </ul>
);
