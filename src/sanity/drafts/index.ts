import type { Attraction, City } from '@/sanity/types';
import drafts from './draftDestinations.json';
import cityEdits from './draftCityEdits.json';

/**
 * Destinations that exist in Sanity only as unpublished drafts.
 *
 * The public site reads published documents only, so drafts never appear on
 * flysan.co.il. To review new destinations before publishing, Vercel preview
 * deployments (and local dev) also show the copies below. The images they
 * reference are already uploaded to Sanity, so they render the same way.
 *
 * draftCityEdits.json holds pending text edits for cities that are already
 * published (keyed by slug), shown the same way on previews only.
 *
 * Once the drafts are published in Sanity, empty both JSON files.
 */
export const showDrafts =
  process.env.VERCEL_ENV === 'preview' ||
  process.env.NODE_ENV === 'development';

type DraftAttraction = Attraction & { citySlug: string };

const draftCities = (showDrafts ? drafts.cities : []) as unknown as City[];
const draftAttractions = (
  showDrafts ? drafts.attractions : []
) as unknown as DraftAttraction[];

type CityEdit = { title?: string; description?: string };
const edits = (showDrafts ? cityEdits : {}) as Record<string, CityEdit>;

/** Applies pending (preview-only) text edits to a published city. */
export const withDraftEdits = <T extends { slug: City['slug'] }>(city: T): T => {
  const edit = city?.slug?.current ? edits[city.slug.current] : undefined;
  return edit ? { ...city, ...edit } : city;
};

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
  return [...cities.map(withDraftEdits), ...(extra as unknown as T[])];
};

export const getDraftCity = (slug: string): City | undefined =>
  draftCities.find((c) => c.slug.current === slug);

export const getDraftAttractions = (citySlug: string): Attraction[] =>
  draftAttractions.filter((a) => a.citySlug === citySlug);

export const getDraftAttractionsByCountry = (country: string): Attraction[] =>
  draftAttractions
    .filter((a) => a.country === country)
    .map((a) => ({ ...a, city: getDraftCity(a.citySlug) })) as Attraction[];
