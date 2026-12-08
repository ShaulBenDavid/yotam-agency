'use client';

import { useEffect } from 'react';
import { reportContactClick } from '@/utils';

// One delegated listener covers every WhatsApp/phone link on the site
// (header, contact pills, mobile bar), so no individual component changes.
export const ContactClickTracking = (): null => {
  useEffect(() => {
    const onClick = (event: MouseEvent): void => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]');
      const href = link?.getAttribute('href') ?? '';

      if (href.startsWith('https://wa.me/')) {
        reportContactClick('whatsapp');
      } else if (href.startsWith('tel:')) {
        reportContactClick('phone');
      }
    };

    document.addEventListener('click', onClick, { capture: true });

    return () =>
      document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
};
