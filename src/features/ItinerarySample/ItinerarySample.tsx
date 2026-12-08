import React, { type ReactNode } from 'react';
import Image from 'next/image';
import ItineraryImg from '@/assets/images/itinerary-sample.jpg';

const listPoints = [
  'תכנון יומי מפורט, שעה אחר שעה',
  'רכבות ותחבורה מוסברות צעד אחר צעד',
  'קישור ניווט לכל נקודה במסלול',
  'הערות וטיפים מהשטח',
];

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
  variant?: 'cards' | 'list';
}

// Real itinerary page with descriptions, dates and hotel name blurred.
export const ItinerarySample = ({
  eyebrow = 'דוגמה מתוך מסמך טיול',
  title = 'מה תקבלו בסוף התכנון',
  action,
  backgroundImage,
  variant = 'cards',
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
    <div className="ds-container ds-section grid grid-cols-1 items-center gap-10 tb:gap-16 min-[860px]:grid-cols-2">
      <div>
        <p className="ds-eyebrow text-[#F2A99F]">{eyebrow}</p>
        <h2 className="ds-h2 text-white">{title}</h2>
        {variant === 'list' ? (
          <>
            <p className="mt-3 text-base text-white/85">
              בסוף התכנון תקבלו מסמך טיול דיגיטלי שמלווה אתכם בכל יום:
            </p>
            <ul className="mt-5 flex list-disc flex-col gap-2 ps-5 text-white/90">
              {listPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p className="mt-3 text-base text-white/80">
              מסמך אחד שמסדר לכם את כל הטיול, בטלפון או מודפס:
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {defaultFeatures.map(({ title: featureTitle, text }) => (
                <li
                  key={featureTitle}
                  className="rounded-xl border border-night-line p-[18px]"
                >
                  <p className="font-bold">{featureTitle}</p>
                  <p className="text-[15px] text-white/70">{text}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        {action && <div className="mt-8">{action}</div>}
      </div>
      <figure>
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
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
