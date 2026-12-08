import React from 'react';
import { FaCheck, FaStar } from 'react-icons/fa';
import { ContactForm } from '@/components/ContactForm';
import { contactLinks } from '@/constants';
import HeroImage from '../../jpConsImg.jpg';

export const CONTACT_FORM_ID = 'contact-form';

const highlights = [
  'מסמך טיול דיגיטלי עם ניווט לכל נקודה',
  'צוות שנמצא גם ביפן, עם ידע מקומי ועדכני מהשטח',
  'ליווי אישי ומלא לאורך כל הטיול ביפן',
];

export const LandingHero = (): JSX.Element => (
  <section className="relative isolate w-full bg-primary-950 text-white">
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${HeroImage.src})` }}
    />
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{ backgroundColor: 'rgba(10, 12, 22, 0.62)' }}
    />
    <div className="ds-container grid grid-cols-1 items-center gap-10 py-12 tb:gap-14 tb:py-20 min-[860px]:grid-cols-[7fr_5fr]">
      <div>
        <p className="text-sm font-semibold tracking-wide text-[#F6D3CC] tb:text-[15px]">
          FlySan · מתכננים חכם, מטיילים רגוע
        </p>
        <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.15] text-white">
          תכנון טיולים ליפן בהתאמה אישית
        </h1>
        <p className="mt-5 text-base leading-relaxed text-white/90 tb:text-[19px]">
          אנחנו בונים לכם מסלול יום אחר יום מתוך היכרות מעמיקה עם יפן וידע מקומי
          מהשטח, מזמינים מלונות, רכבות ואטרקציות, ומלווים אתכם באופן אישי עד
          החזרה הביתה.
        </p>
        <ul className="mt-6 flex flex-col gap-2.5 text-[15px] text-white/95 tb:text-base">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <FaCheck
                size={14}
                aria-hidden
                className="mt-1.5 shrink-0 text-[#7FD6A2]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a
          href="#reviews"
          className="mt-7 inline-flex items-center gap-2.5 text-[15px] text-white/90 hover:text-white"
        >
          <span className="text-lg font-extrabold text-white">5.0</span>
          <span className="flex gap-0.5 text-[#F0B43C]" aria-label="5 כוכבים">
            {[0, 1, 2, 3, 4].map((star) => (
              <FaStar key={star} size={15} aria-hidden />
            ))}
          </span>
          <span className="underline-offset-4 hover:underline">
            ביקורות מטיילים בגוגל
          </span>
        </a>
      </div>
      <div id={CONTACT_FORM_ID} className="scroll-mt-28">
        <ContactForm
          title="נתחיל לתכנן?"
          subtitle="השאירו פרטים ונחזור אליכם לשיחת היכרות ללא התחייבות"
          className="max-w-none"
        />
        <a
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block text-center text-sm font-semibold text-white/90 underline-offset-4 hover:underline"
        >
          מעדיפים לכתוב? שלחו הודעה בוואטסאפ
        </a>
      </div>
    </div>
  </section>
);
