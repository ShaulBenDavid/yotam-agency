import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';
import { CONTACT_FORM_ID } from '../LandingHero';

const options = [
  {
    title: 'פגישת ייעוץ',
    text: 'למי שמתכנן לבד ורוצה לוודא שהמסלול נכון.',
    points: [
      'פגישת ייעוץ ממוקדת בזום',
      'הכוונה לבניית מסלול עצמאי והמלצות על ערים, אזורים ועונות',
      'תשובות לשאלות וטיפים שיחסכו זמן וכסף',
    ],
    cta: 'לתיאום פגישת ייעוץ',
    featured: false,
  },
  {
    title: 'תכנון מלא וליווי',
    text: 'למי שרוצה שנבנה ונסדר הכול.',
    points: [
      'שאלון אפיון אישי ומסלול יומי שנבנה מאפס',
      'סגירת מלונות, סיורים, אטרקציות וטיסות',
      'תכנון תחבורה מפורט ומסמך טיול דיגיטלי מלא',
      'ליווי אישי ומלא לאורך כל הטיול ביפן',
    ],
    cta: 'לשיחת היכרות',
    featured: true,
  },
];

export const WorkOptions = (): JSX.Element => (
  <Section className="border-y border-line bg-white">
    <SectionHeader
      align="start"
      eyebrow="שתי דרכים לעבוד איתנו"
      title="בחרו את רמת הליווי שמתאימה לכם"
    />
    <div className="grid grid-cols-1 gap-5 tb:gap-6 min-[860px]:grid-cols-2">
      {options.map(({ title, text, points, cta, featured }) => (
        <div
          key={title}
          className={twMerge(
            'ds-card flex flex-col rounded-2xl bg-page p-6 tb:p-8',
            featured && 'border-2 border-primary-950'
          )}
        >
          <h3 className="text-xl font-extrabold text-ink tb:text-[22px]">
            {title}
          </h3>
          <p className="mt-1.5 text-ink-soft">{text}</p>
          <ul className="mt-5 flex list-disc flex-col gap-2 ps-5 text-[15px] text-ink marker:text-accent tb:text-base">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <a
            href={`#${CONTACT_FORM_ID}`}
            className={twMerge(
              pillBaseClassName,
              featured
                ? pillVariantClassNames.primary
                : pillVariantClassNames.secondary,
              'mt-7 self-start'
            )}
          >
            {cta}
          </a>
        </div>
      ))}
    </div>
  </Section>
);
