import React from 'react';
import { twMerge } from 'tailwind-merge';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import { contactLinks } from '@/constants';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';

export const MOBILE_CONTACT_BAR_HEIGHT_CLASS = 'h-[72px]';

// Fixed bottom bar on phones only (hidden from the `tb` breakpoint up).
export const MobileContactBar = (): JSX.Element => (
  <>
    <div
      aria-hidden
      className={twMerge(MOBILE_CONTACT_BAR_HEIGHT_CLASS, 'tb:hidden')}
    />
    <nav
      aria-label="יצירת קשר מהירה"
      className={twMerge(
        MOBILE_CONTACT_BAR_HEIGHT_CLASS,
        'fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2.5 border-t border-line bg-white/95 px-3.5 pb-[env(safe-area-inset-bottom)] pt-2.5 shadow-sheet backdrop-blur-md tb:hidden'
      )}
    >
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={twMerge(
          pillBaseClassName,
          pillVariantClassNames.primary,
          'min-h-12 w-full'
        )}
      >
        <FaWhatsapp size={18} aria-hidden className="text-whatsapp" />
        <span>WhatsApp</span>
      </a>
      <a
        href={contactLinks.tel}
        className={twMerge(
          pillBaseClassName,
          pillVariantClassNames.secondary,
          'min-h-12 w-full'
        )}
      >
        <FaPhone size={14} aria-hidden />
        <span>שיחה</span>
      </a>
    </nav>
  </>
);
