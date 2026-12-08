import React from 'react';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

// Existing Elfsight Google Reviews widget (same app id, lazy loaded as before).
export const ReviewsSection = (): JSX.Element => (
  <Section id="reviews" className="scroll-mt-24">
    <SectionHeader
      eyebrow="ביקורות"
      title="מה המטיילים שלנו מספרים"
      subtitle="ביקורות אמיתיות מגוגל, מתעדכנות אוטומטית"
    />
    <div
      className="elfsight-app-0ccda39a-87b9-45d4-8ffc-ca63c7e79275"
      data-elfsight-app-lazy
    ></div>
  </Section>
);
