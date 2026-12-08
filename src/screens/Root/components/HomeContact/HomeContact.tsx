import React from 'react';
import { MdAccessTime } from 'react-icons/md';
import { Contact } from '@/components/Contact';
import { ContactForm } from '@/components/ContactForm';

export const HOME_CONTACT_ID = 'contact';

export const HomeContact = (): JSX.Element => (
  <section
    id={HOME_CONTACT_ID}
    className="ds-section w-full scroll-mt-24 bg-tint"
    aria-labelledby="home-contact-title"
  >
    <div className="ds-container grid grid-cols-1 items-start gap-10 tb:gap-16 min-[860px]:grid-cols-2">
      <div>
        <p className="ds-eyebrow">יצירת קשר</p>
        <h2 id="home-contact-title" className="ds-h2">
          בואו נתחיל לתכנן את הטיול שלכם
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-soft tb:text-lg">
          ספרו לנו בקצרה על הטיול שאתם מדמיינים, ונחזור אליכם לשיחת היכרות ללא
          התחייבות.
        </p>
        <Contact tone="onLight" className="mt-8 justify-start" />
        <div className="mt-6 flex items-start gap-2 text-sm text-ink-muted tb:text-[15px]">
          <MdAccessTime size={20} aria-hidden className="mt-0.5 shrink-0" />
          <div className="flex flex-col gap-0.5">
            <span>בימים א’-ה’ בין השעות 09:00-18:00</span>
            <span>ביום ו׳ בין השעות 09:00-13:00</span>
          </div>
        </div>
      </div>
      <ContactForm className="max-w-none rounded-2xl" />
    </div>
  </section>
);
