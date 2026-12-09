import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, ogImages } from '@/metadata';
import CountriesJSON from '@/constants/content/countries.json';
import { Routes } from '@/routes';
import { allCountries } from '@/routes/routes.types';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { getGuides, GuidesIndex } from '@/features/Guides';

export const revalidate = 3600;

export function generateStaticParams() {
  return [
    // ! Archive countries for now
    // { country: Routes.SRI_LANKA },
    // { country: Routes.THAILAND },
    { country: Routes.JAPAN },
  ];
}

type CountryGuidesPageProps = {
  params: Promise<{
    country: Routes.SRI_LANKA | Routes.THAILAND | Routes.JAPAN;
  }>;
};

export async function generateMetadata({
  params,
}: CountryGuidesPageProps): Promise<Metadata> {
  const { country } = await params;
  if (!allCountries.includes(country)) {
    notFound();
  }

  const { title } = CountriesJSON[country];
  const pageTitle = `מדריכים ל${title}: מידע לתכנון טיול | FLYSAN`;
  const description = `מדריכים מקצועיים לתכנון טיול ל${title}: מתי לטוס, איפה לישון, איך מתניידים ומה חשוב לדעת מראש, מצוות FLYSAN.`;
  const url = absoluteUrl(`/country/${country}/blog`);

  return {
    title: { absolute: pageTitle },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      images: ogImages,
      title: pageTitle,
      description,
      url,
      siteName: 'FlySan',
      type: 'website',
      locale: 'he_IL',
    },
    twitter: {
      images: ogImages,
      title: pageTitle,
      description,
      card: 'summary_large_image',
    },
  };
}

const CountryGuidesPage = async ({
  params,
}: CountryGuidesPageProps): Promise<JSX.Element> => {
  const { country } = await params;
  if (!allCountries.includes(country)) {
    notFound();
  }

  const { title } = CountriesJSON[country];
  const guides = await getGuides(country);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'בית', url: absoluteUrl('/') },
          { name: title, url: absoluteUrl(`/country/${country}`) },
          {
            name: `מדריכים ל${title}`,
            url: absoluteUrl(`/country/${country}/blog`),
          },
        ]}
      />
      <GuidesIndex countryName={title} countrySlug={country} guides={guides} />
    </>
  );
};

export default CountryGuidesPage;
