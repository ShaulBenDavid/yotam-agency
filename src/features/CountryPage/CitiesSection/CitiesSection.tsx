import React, { type ReactNode } from 'react';
import { ImageLink } from '@/components/ImageLink';
import { ImageLinkProps } from '@/components/ImageLink/ImageLink';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

interface CitiesSectionProps {
  countryName: string;
  cities: ImageLinkProps[];
  title?: string;
  eyebrow?: string;
  align?: 'center' | 'start';
  action?: ReactNode;
}

export const CitiesSection = ({
  countryName,
  cities,
  title,
  eyebrow,
  align = 'center',
  action,
}: CitiesSectionProps): JSX.Element => (
  <Section>
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 tb:mb-10">
      <SectionHeader
        title={title ?? `יעדים ב${countryName}`}
        eyebrow={eyebrow}
        align={align}
        className="mb-0 w-full flex-1 tb:mb-0"
      />
      {action}
    </div>
    <div className="grid grid-cols-2 gap-3 tb:grid-cols-3 tb:gap-5 max-tb:[&>*:last-child:nth-child(odd)]:col-span-2">
      {cities.map(({ title: cityTitle, href, image }) => (
        <ImageLink title={cityTitle} href={href} image={image} key={href} />
      ))}
    </div>
  </Section>
);
