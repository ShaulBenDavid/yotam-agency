import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, ogImages, truncateDescription } from '@/metadata';
import CountriesJSON from '@/constants/content/countries.json';
import { getAllPostsSlug } from '@/sanity/queries/post/post.client';
import { Post } from '@/sanity/types';
import { Routes } from '@/routes';
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
  FaqJsonLd,
} from '@/components/JsonLd';
import {
  getDraftGuideParams,
  getGuide,
  getGuides,
  GuideArticle,
  pickRelated,
  type Guide,
} from '@/features/Guides';

type GuidePageProps = {
  params: Promise<{
    country: Routes.SRI_LANKA | Routes.THAILAND | Routes.JAPAN;
    slug: string;
  }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts: Post[] = await getAllPostsSlug();
  const published = posts
    .filter((post) => post.slug?.current)
    .map((post) => ({ slug: post.slug.current, country: post.country }));

  return [...published, ...getDraftGuideParams()];
}

const imageUrl = (guide: Guide): string | undefined => {
  if (!guide.image) return undefined;
  return typeof guide.image.src === 'string'
    ? guide.image.src
    : absoluteUrl(guide.image.src.src);
};

const findGuide = async (
  country: string,
  slug: string
): Promise<Guide | undefined> => {
  const guide = await getGuide(slug);
  return guide && guide.country === country ? guide : undefined;
};

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { country, slug } = await params;
  const guide = await findGuide(country, slug);
  if (!guide) {
    notFound();
  }

  const title = guide.seoTitle || guide.title;
  const description = truncateDescription(
    guide.seoDescription || guide.description
  );
  const url = absoluteUrl(`/country/${country}/blog/${slug}`);
  const image = imageUrl(guide);
  const images = image ? [{ url: image, alt: guide.image?.alt }] : ogImages;

  return {
    title: guide.seoTitle ? { absolute: guide.seoTitle } : title,
    description,
    alternates: {
      canonical: url,
    },
    // Unapproved drafts exist on preview deployments only; never index them.
    ...(guide.isDraft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      images,
      title,
      description,
      url,
      siteName: 'FlySan',
      type: 'article',
      locale: 'he_IL',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
    twitter: {
      images,
      title,
      description,
      card: 'summary_large_image',
    },
  };
}

const GuidePage = async ({ params }: GuidePageProps): Promise<JSX.Element> => {
  const { country, slug } = await params;
  if (!CountriesJSON[country]) {
    notFound();
  }

  const guide = await findGuide(country, slug);
  if (!guide) {
    notFound();
  }

  const { title: countryName } = CountriesJSON[country];
  const related = pickRelated(guide, await getGuides(country));
  const url = absoluteUrl(`/country/${country}/blog/${slug}`);

  return (
    <>
      <ArticleJsonLd
        headline={guide.title}
        description={truncateDescription(
          guide.seoDescription || guide.description
        )}
        imageUrl={imageUrl(guide)}
        datePublished={guide.publishedAt}
        dateModified={guide.updatedAt}
        url={url}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'בית', url: absoluteUrl('/') },
          { name: countryName, url: absoluteUrl(`/country/${country}`) },
          {
            name: `מדריכים ל${countryName}`,
            url: absoluteUrl(`/country/${country}/blog`),
          },
          { name: guide.title, url },
        ]}
      />
      {!!guide.faq.length && <FaqJsonLd items={guide.faq} />}
      <GuideArticle guide={guide} related={related} countryName={countryName} />
    </>
  );
};

export default GuidePage;
