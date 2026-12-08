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
      <section className="relative isolate flex min-h-[380px] w-full items-center justify-center bg-primary-950 tb:min-h-[520px]">
        <PageBackdrop
          desktop={HeroImage}
          mobile={HeroImageMobile}
          overlay="radial-gradient(ellipse at center, rgba(8,14,32,0.5) 0%, rgba(8,14,32,0.3) 60%, rgba(8,14,32,0.2) 100%)"
          objectPosition="center 35%"
        />
        <div className="ds-container py-16 text-center">
          <h1
            className="ds-h1 text-white"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}
          >
            האנשים שמאחורי הטיול שלכם
          </h1>
        </div>
      </section>
      <TeamSection showHeader={false} priorityImages className="bg-white" />
      <div className="relative isolate bg-primary-950">
        <PageBackdrop
          desktop={HeroImage}
          mobile={HeroImageMobile}
          overlay="rgba(8, 14, 32, 0.58)"
          objectPosition="center 35%"
        />
        <div style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}>
          <ContactUs onImage />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
