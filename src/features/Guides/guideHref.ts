import { Routes } from '@/routes';

export const guidesIndexHref = (country: string): string =>
  `/${Routes.COUNTRY}/${country}/${Routes.BLOG}`;

export const guideHref = ({
  country,
  slug,
}: {
  country: string;
  slug: string;
}): string => `${guidesIndexHref(country)}/${slug}`;
