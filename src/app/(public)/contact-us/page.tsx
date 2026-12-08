import React from 'react';
import type { Metadata } from 'next';
import { ContactUs } from '@/features/ContactUs';
import { ContactForm } from '@/components/ContactForm';
import { PageBackdrop } from '@/components/PageBackdrop';
import BackgroundImage from '@/assets/images/pages/contact-bg.jpg';
import BackgroundImageMobile from '@/assets/images/pages/contact-bg-mobile.jpg';
import { contactUsMetadata } from '@/metadata';

export const metadata: Metadata = contactUsMetadata;

const ContactUS = (): JSX.Element => (
  <div className="flex flex-grow flex-col">
    <section className="relative isolate w-full bg-primary-950">
      <PageBackdrop
        desktop={BackgroundImage}
        mobile={BackgroundImageMobile}
        overlay="rgba(10, 12, 22, 0.5)"
        objectPosition="25% 40%"
      />
      <div className="ds-container flex flex-col items-center py-14 tb:py-20">
        <h1
          className="ds-h1 text-center text-white"
          style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}
        >
          ליצירת קשר
        </h1>
        <p className="mt-3 max-w-[560px] text-center text-base text-white/85 tb:text-lg">
          ספרו לנו בקצרה על הטיול שאתם מדמיינים, ונחזור אליכם לשיחת היכרות ללא
          התחייבות.
        </p>
        <ContactForm className="mt-8 w-full max-w-[640px] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.35)] tb:mt-10" />
      </div>
    </section>
    <ContactUs />
  </div>
);

export default ContactUS;
