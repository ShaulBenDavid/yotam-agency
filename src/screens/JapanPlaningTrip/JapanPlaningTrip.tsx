import React from 'react';
import { twMerge } from 'tailwind-merge';
import { ContactUs } from '@/features/ContactUs';
import { Routes } from '@/routes';
import { ShareWithFriends } from '@/features/ShareWithFriends';
import { TrustStrip } from '@/features/TrustStrip';
import { ReviewsSection } from '@/features/ReviewsSection';
import { TeamSection } from '@/features/TeamSection';
import { ItinerarySample } from '@/features/ItinerarySample';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';
import { LandingHero, CONTACT_FORM_ID } from './components/LandingHero';
import { HowItWorks } from './components/HowItWorks';
import { WorkOptions } from './components/WorkOptions';
import { LandingFaq } from './components/LandingFaq';

export const JapanPlaningTrip = (): JSX.Element => {
  return (
    <div className="flex flex-col" id="japan-planing-trip" tabIndex={-1}>
      <LandingHero />
      <TrustStrip
        items={[
          { title: '5.0 בגוגל', text: 'ביקורות של מטיילים' },
          { title: 'היכרות מעמיקה עם יפן', text: 'ידע מקומי ועדכני מהשטח' },
          { title: 'מסלול שנבנה מאפס', text: 'אין חבילות מוכנות' },
          { title: 'ליווי אישי ומלא', text: 'לאורך כל הטיול ביפן' },
        ]}
      />
      <ReviewsSection />
      <HowItWorks />
      <ItinerarySample
        action={
          <a
            href={`#${CONTACT_FORM_ID}`}
            className={twMerge(pillBaseClassName, pillVariantClassNames.onDark)}
          >
            לשיחת היכרות
          </a>
        }
      />
      <TeamSection />
      <WorkOptions />
      <LandingFaq />
      <ContactUs title="מוכנים להתחיל לתכנן?" />
      <ShareWithFriends url={`/${Routes.JAPAN_PLANING_TRIP}`} />
    </div>
  );
};
