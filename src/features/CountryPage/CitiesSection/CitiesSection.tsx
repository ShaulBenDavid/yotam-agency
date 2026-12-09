import React, { type ReactNode } from 'react';
import {
  DestinationGrid,
  type DestinationCardData,
} from '@/features/DestinationGrid';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

interface CitiesSectionProps {
  countryName: string;
  cities: DestinationCardData[];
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
    <DestinationGrid destinations={cities} />
  </Section>
);
