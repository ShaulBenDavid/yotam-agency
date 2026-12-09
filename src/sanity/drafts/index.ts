import type { Attraction, City } from '@/sanity/types';
import drafts from './draftDestinations.json';

/**
 * Destinations that exist in Sanity only as unpublished drafts.
 *
 * The public site reads published documents only, so drafts never appear on
 * flysan.co.il. To review new destinations before publishing, Vercel preview
 * deployments (and local dev) also show the copies below. The images they
 * reference are already uploaded to Sanity, so they render the same way.
 *
 * Once the drafts are published in Sanity, empty draftDestinations.json.
 */
export const showDrafts =
  process.env.VERCEL_ENV === 'preview' ||
  process.env.NODE_ENV === 'development';

type DraftAttraction = Attraction & { citySlug: string };

const draftCities = (showDrafts ? drafts.cities : []) as unknown as City[];
const draftAttractions = (
  showDrafts ? drafts.attractions : []
) as unknown as DraftAttraction[];

const hasSlug = <T extends { slug: City['slug'] }>(items: T[], slug: string) =>
  items.some((item) => item.slug?.current === slug);

/** Adds draft cities for the country, skipping any already published. */
export const withDraftCities = <T extends { slug: City['slug'] }>(
  cities: T[],
  country?: string
): T[] => {
  const extra = draftCities.filter(
    (c) => (!country || c.country === country) && !hasSlug(cities, c.slug.current)
  );
  return [...cities, ...(extra as unknown as T[])];
};

export const getDraftCity = (slug: string): City | undefined =>
  draftCities.find((c) => c.slug.current === slug);

export const getDraftAttractions = (citySlug: string): Attraction[] =>
  draftAttractions.filter((a) => a.citySlug === citySlug);

export const getDraftAttractionsByCountry = (country: string): Attraction[] =>
  draftAttractions
    .filter((a) => a.country === country)
    .map((a) => ({ ...a, city: getDraftCity(a.citySlug) })) as Attraction[];
