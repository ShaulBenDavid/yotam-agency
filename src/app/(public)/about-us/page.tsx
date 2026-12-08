import React from 'react';
import type { Metadata } from 'next';
import { ContactUs } from '@/features/ContactUs';
import { TeamSection } from '@/features/TeamSection';
import { PageBackdrop } from '@/components/PageBackdrop';
import HeroImage from '@/assets/images/pages/about-hero.jpg';
import HeroImageMobile from '@/assets/images/pages/about-hero-mobile.jpg';
import { aboutUsMetadata } from '@/metadata';

export const metadata: Metadata = aboutUsMetadata;

const AboutUs = () => {
  return (
    <div className="flex flex-col">
      <section className="relative isolate flex min-h-[360px] w-full items-end bg-primary-950 tb:min-h-[460px]">
        <PageBackdrop
          desktop={HeroImage}
          mobile={HeroImageMobile}
          overlay="linear-gradient(180deg, rgba(8,14,32,0.15) 0%, rgba(8,14,32,0.35) 45%, rgba(8,14,32,0.7) 100%)"
          objectPosition="center 40%"
        />
        <div className="ds-container pb-10 pt-24 tb:pb-14">
          <p className="ds-eyebrow text-[#F6D3CC]">מי אנחנו</p>
          <h1 className="ds-h1 text-white">האנשים שמאחורי הטיול שלכם</h1>
        </div>
      </section>
      <TeamSection showHeader={false} priorityImages className="bg-white" />
      <ContactUs />
    </div>
  );
};

export default AboutUs;
