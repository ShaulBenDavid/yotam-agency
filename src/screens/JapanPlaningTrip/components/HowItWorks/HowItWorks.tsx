import React from 'react';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

const steps = [
  {
    title: 'שיחת היכרות',
    text: 'שיחה אישית ושאלון היכרות למילוי, כדי שנבין מי אתם, מה אתם אוהבים ואיזה טיול אתם מדמיינים.',
  },
  {
    title: 'בניית המסלול',
    text: 'מסלול ראשוני, תיקונים ודיוקים יחד איתכם, עד שהוא מרגיש בדיוק נכון.',
  },
  {
    title: 'הזמנות',
    text: 'מלונות, אטרקציות וסיורים, מתואמים כולם עם המסלול.',
  },
  {
    title: 'יוצאים לדרך',
    text: 'מקבלים את מסמך הטיול, ואנחנו איתכם בליווי אישי ומלא לאורך כל הטיול ביפן.',
  },
];

export const HowItWorks = (): JSX.Element => (
  <Section className="border-y border-line bg-white">
    <SectionHeader align="start" eyebrow="התהליך" title="איך זה עובד" />
    <ol className="grid grid-cols-1 gap-4 tb:gap-5 min-[860px]:grid-cols-4">
      {steps.map(({ title, text }, index) => (
        <li key={title} className="ds-card rounded-2xl bg-page p-6 tb:p-7">
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-950 font-extrabold text-white"
          >
            {index + 1}
          </span>
          <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
            {text}
          </p>
        </li>
      ))}
    </ol>
  </Section>
);
