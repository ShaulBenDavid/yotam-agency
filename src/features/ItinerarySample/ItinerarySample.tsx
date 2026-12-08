import React, { type ReactNode } from 'react';
import Image from 'next/image';
import ItineraryImg from '@/assets/images/itinerary-sample.jpg';

const defaultFeatures = [
  { title: 'סקירת הטיול', text: 'כל הימים, הערים והמלונות בטבלה אחת' },
  { title: 'כרטיס לכל יום', text: 'שעות, אטרקציות וזמני הליכה' },
  { title: 'תחבורה ברורה', text: 'איזו רכבת, מאיזה רציף ולכמה זמן' },
  { title: 'ניווט וטיפים', text: 'קישור לכל נקודה והערות מהשטח' },
];

interface ItinerarySampleProps {
  eyebrow?: string;
  title?: string;
  action?: ReactNode;
  backgroundImage?: string;
}

// Real itinerary page with descriptions, dates and hotel name blurred.
export const ItinerarySample = ({
  eyebrow = 'דוגמה מתוך מסמך טיול',
  title = 'מה תקבלו בסוף התכנון',
  action,
  backgroundImage,
}: ItinerarySampleProps): JSX.Element => (
  <section
    className="relative isolate w-full bg-night text-white"
    aria-label={title}
  >
    {backgroundImage && (
      <>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundColor: 'rgba(9, 12, 20, 0.85)' }}
        />
      </>
    )}
    <div className="ds-container-content ds-section grid grid-cols-1 items-center gap-10 md:grid-cols-2 tb:gap-16">
      <div>
        <p className="ds-eyebrow text-[#F2A99F]">{eyebrow}</p>
        <h2 className="ds-h2 text-white">{title}</h2>
        <p className="mt-3 text-base text-white/80">
          מסמך אחד שמסדר לכם את כל הטיול, בטלפון או מודפס:
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {defaultFeatures.map(({ title: featureTitle, text }) => (
            <li
              key={featureTitle}
              className="rounded-card border border-night-line p-4"
            >
              <p className="font-bold">{featureTitle}</p>
              <p className="text-[15px] text-white/70">{text}</p>
            </li>
          ))}
        </ul>
        {action && <div className="mt-8">{action}</div>}
      </div>
      <figure>
        <div className="overflow-hidden rounded-card bg-white shadow-lift">
          <Image
            src={ItineraryImg}
            alt="עמוד לדוגמה מתוך מסמך טיול של FlySan, עם פרטים מטושטשים"
            unoptimized
            className="h-[460px] w-full object-cover object-top tb:h-[560px]"
          />
        </div>
        <figcaption className="mt-3 text-[13px] text-white/70">
          עמוד אמיתי מתוך מסמך טיול · התיאורים המלאים נשלחים ללקוחות בלבד
        </figcaption>
      </figure>
    </div>
  </section>
);
