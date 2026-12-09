import { client } from '@/sanity/sanity.client';
import { Attraction } from '@/sanity/types';
import {
  getDraftAttractions,
  getDraftAttractionsByCountry,
} from '@/sanity/drafts';
import {
  getFiveAttractionsQuery,
  getAttractionsQuery,
  getAttractionsByCountryQuery,
} from './attraction.queries';

export const getFiveAttractions = async (
  cityName: string
): Promise<Attraction[]> => {
  const attractions: Attraction[] = await client.fetch(
    getFiveAttractionsQuery,
    { slug: cityName }
  );
  return attractions.length
    ? attractions
    : getDraftAttractions(cityName).slice(0, 5);
};

export const getAttractions = async (
  cityName: string
): Promise<Attraction[]> => {
  const attractions: Attraction[] = await client.fetch(getAttractionsQuery, {
    slug: cityName,
  });
  return attractions.length ? attractions : getDraftAttractions(cityName);
};

export const getAttractionsByCountry = async (
  countrySlug: string
): Promise<Attraction[]> =>
  [
    ...(await client.fetch(getAttractionsByCountryQuery, {
      slug: countrySlug,
    })),
    ...getDraftAttractionsByCountry(countrySlug),
  ];
