import React from 'react';
import type { Metadata } from 'next';
import { ContactUs } from '@/features/ContactUs';
import { TeamSection } from '@/features/TeamSection';
import { aboutUsMetadata } from '@/metadata';

export const metadata: Metadata = aboutUsMetadata;

const AboutUs = () => {
  return (
    <div className="flex flex-col">
      <TeamSection
        headingAs="h1"
        priorityImages
        className="border-b border-line bg-white pt-12 tb:pt-16"
      />
      <ContactUs />
    </div>
  );
};

export default AboutUs;
