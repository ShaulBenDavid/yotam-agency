'use client';

import React from 'react';
import { FaHotel } from 'react-icons/fa';
import { Intro } from '@/features/Intro';
import { CityLinkType } from '@/sanity/queries/city';
import { Attraction, Hotel } from '@/sanity/types';
import { HotelCard } from '@/components/HotelCard';
import { forUrl } from '@/sanity/sanity.utils';
import { ShareWithFriends } from '../../features/ShareWithFriends';
import { ContactUs } from '../../features/ContactUs';
import { CarouselSection } from './components/CarouselSection';
import { AttractionCard } from '@/components/AttractionCard';
import { MdOutlineAttractions } from 'react-icons/md';
import { Routes } from '@/routes';
import { Section } from '@/components/Section';
import { HotelModal, useHotelModal } from '@/features/HotelModal';
import {
  AttractionModal,
  useAttractionModal,
} from '@/features/AttractionModal';
import { stripDecorativeEmojis } from '@/utils';

interface CityProps {
  cityName: string;
  countryName: string;
  description: string;
  image: string;
  citySlug: string;
  countrySlug: string;
  cities?: CityLinkType[];
  hotels: Hotel[];
  attractions: Attraction[];
}

export const City = ({
  cityName,
  countryName,
  description,
  image,
  citySlug,
  countrySlug,
  hotels,
  attractions,
}: CityProps): JSX.Element => {
  const { onShow, onClose, hotelModalRef, hotelModalData } = useHotelModal();
  const {
    onShowAttraction,
    onCloseAttraction,
    attractionModalRef,
    attractionModalData,
  } = useAttractionModal();

  return (
    <div className="flex flex-col" id={citySlug} tabIndex={-1}>
      <Intro
        title={`${countryName} - ${cityName}`}
        image={image}
        maxHeight="360px"
      />
      <Section width="prose" className="pb-0 tb:pb-0">
        <p className="ds-body text-[17px]">
          {stripDecorativeEmojis(description)}
        </p>
      </Section>
      {!!hotels.length && (
        <CarouselSection
          title={`אז איפה ישנים ב${cityName}`}
          data={hotels}
          linkText="לכל הבתי מלון"
          linkHref={`${citySlug}/${Routes.HOTELS}`}
          icon={<FaHotel size={50} aria-hidden />}
          subject="מלונות"
          cardRender={(params) => (
            <HotelCard
              name={params.title}
              image={forUrl(params.mainImage).url()}
              address={params.address}
              stars={params.starRating}
              rate={params.reviewScore}
              fromPrice={params?.price}
              mapLink={params.mapLink}
              onClick={() => onShow(params)}
            />
          )}
        />
      )}
      {!!attractions.length && (
        <>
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
        </>
      )}

      <ContactUs />
      <ShareWithFriends url={`/${Routes.COUNTRY}/${countrySlug}/${citySlug}`} />
      <HotelModal onClose={onClose} ref={hotelModalRef} data={hotelModalData} />
      <AttractionModal
        onClose={onCloseAttraction}
        ref={attractionModalRef}
        data={attractionModalData}
      />
    </div>
  );
};
