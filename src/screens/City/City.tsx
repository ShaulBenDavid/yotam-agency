'use client';

import React from 'react';
import { MdOutlineAttractions } from 'react-icons/md';
import { Attraction } from '@/sanity/types';
import { forUrl } from '@/sanity/sanity.utils';
import { ShareWithFriends } from '../../features/ShareWithFriends';
import { ContactUs } from '../../features/ContactUs';
import { CarouselSection } from './components/CarouselSection';
import { AttractionCard } from '@/components/AttractionCard';
import { Routes } from '@/routes';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';
import { PageBackdrop } from '@/components/PageBackdrop';
import { ButtonLink, ButtonLinkVariants } from '@/components/ButtonLink';
import { DestinationHero } from '@/features/DestinationHero';
import {
  AttractionModal,
  useAttractionModal,
} from '@/features/AttractionModal';
import type { HeroImage } from '@/constants/destinationImages';
import { stripDecorativeEmojis } from '@/utils';

interface CityProps {
  cityName: string;
  countryName: string;
  description: string;
  heroImage?: HeroImage;
  fallbackImage?: string;
  citySlug: string;
  countrySlug: string;
  attractions: Attraction[];
}

export const City = ({
  cityName,
  countryName,
  description,
  heroImage,
  fallbackImage,
  citySlug,
  countrySlug,
  attractions,
}: CityProps): JSX.Element => {
  const {
    onShowAttraction,
    onCloseAttraction,
    attractionModalRef,
    attractionModalData,
  } = useAttractionModal();

  const countryHref = `/${Routes.COUNTRY}/${countrySlug}`;

  return (
    <div className="flex flex-col" id={citySlug} tabIndex={-1}>
      <DestinationHero
        title={cityName}
        eyebrow={`יעד ב${countryName}`}
        image={heroImage}
        fallbackImage={fallbackImage}
        breadcrumbs={[
          { name: 'בית', href: '/' },
          { name: countryName, href: countryHref },
          { name: cityName },
        ]}
      >
        <ButtonLink
          href={`/${Routes.JAPAN_PLANING_TRIP}`}
          variant={ButtonLinkVariants.ON_DARK}
        >
          תכנון טיול בהתאמה אישית
        </ButtonLink>
        {!!attractions.length && (
          <ButtonLink
            href={`#${citySlug}-attractions`}
            variant={ButtonLinkVariants.ON_DARK_OUTLINE}
          >
            אטרקציות ב{cityName}
          </ButtonLink>
        )}
      </DestinationHero>

      <Section width="prose">
        <SectionHeader
          title={`על ${cityName}`}
          align="start"
          className="mb-5 tb:mb-6"
        />
        <p className="ds-body whitespace-pre-line text-[17px] tb:text-lg">
          {stripDecorativeEmojis(description)}
        </p>
      </Section>

      {!!attractions.length && (
        <div id={`${citySlug}-attractions`}>
          <CarouselSection
            tone="tint"
            subject="אטרקציות"
            title={`אז מה עושים ב${cityName}`}
            data={attractions}
            linkText="לכל האטרקציות"
            linkHref={`${citySlug}/${Routes.ATTRACTIONS}`}
            icon={<MdOutlineAttractions size={50} aria-hidden />}
            cardRender={(params) => (
              <AttractionCard
                name={params.title}
                image={forUrl(params.mainImage).url()}
                description={params.description}
                onClick={() => onShowAttraction(params)}
              />
            )}
          />
        </div>
      )}

      {heroImage ? (
        <div className="relative isolate bg-primary-950">
          <PageBackdrop
            desktop={heroImage.desktop}
            mobile={heroImage.mobile}
            objectPosition={heroImage.position}
            overlay="rgba(8, 14, 32, 0.62)"
          />
          <div style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}>
            <ContactUs onImage title={`רוצים לשלב את ${cityName} בטיול?`} />
          </div>
        </div>
      ) : (
        <ContactUs />
      )}

      <div className="ds-container -mb-4 pt-10 text-center tb:pt-14">
        <ButtonLink href={countryHref} variant={ButtonLinkVariants.SECONDARY}>
          לכל היעדים ב{countryName}
        </ButtonLink>
      </div>
      <ShareWithFriends url={`/${Routes.COUNTRY}/${countrySlug}/${citySlug}`} />
      <AttractionModal
        onClose={onCloseAttraction}
        ref={attractionModalRef}
        data={attractionModalData}
      />
    </div>
  );
};
