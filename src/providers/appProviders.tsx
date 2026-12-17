'use client';

import React, { Suspense } from 'react';
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';
import { CookieConsent } from './CookieConsent';
import { ContactClickTracking } from './ContactClickTracking';
import { LeadSourceCapture } from './LeadSourceCapture';

export const AppProviders = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => (
  <>
    {children}
    <CookieConsent />
    <ContactClickTracking />
    <LeadSourceCapture />
    <Suspense fallback={null}>
      <ProgressBar
        height="4px"
        color="#071952"
        options={{ showSpinner: false }}
        shallowRouting
      />
    </Suspense>
  </>
);
