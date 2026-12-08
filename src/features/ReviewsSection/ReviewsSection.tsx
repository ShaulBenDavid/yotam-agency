import React from 'react';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

// Existing Elfsight Google Reviews widget (same app id, lazy loaded as before).
export const ReviewsSection = (): JSX.Element => (
  <Section id="reviews" className="scroll-mt-24">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <SectionHeader
        align="start"
        eyebrow="ביקורות"
        title="מה המטיילים שלנו מספרים"
        className="mb-0 tb:mb-0"
      />
      <p className="text-sm text-ink-muted">
        ביקורות אמיתיות מגוגל, מתעדכנות אוטומטית
      </p>
    </div>
    <div
      className="elfsight-app-0ccda39a-87b9-45d4-8ffc-ca63c7e79275"
      data-elfsight-app-lazy
    ></div>
  </Section>
);
