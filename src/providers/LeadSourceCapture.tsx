'use client';

import { useEffect } from 'react';
import { captureLeadSource } from '@/utils/leadSource.utils';

/** Notes how the visitor reached the site, for the lead email. Renders nothing. */
export const LeadSourceCapture = (): null => {
  useEffect(captureLeadSource, []);
  return null;
};
