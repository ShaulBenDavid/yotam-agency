import React from 'react';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';
import { ButtonLink } from '@/components/ButtonLink';
import { Routes } from '@/routes';

const services = [
  {
    title: 'תכנון מסלול אישי',
    text: 'מסלול יום אחר יום עם תחבורה, זמני נסיעה וקישורי ניווט, במסמך דיגיטלי אחד וברור.',
  },
  {
    title: 'הזמנות במקום אחד',
    text: 'מלונות, אטרקציות, סיורים, העברות וטיסות, דרך הקשרים המקומיים שלנו ביפן.',
  },
  {
    title: 'ליווי אישי ומלא לאורך כל הטיול ביפן',
    text: 'אנחנו זמינים לכל שאלה, שינוי או בקשה, לפני הטיסה ולאורך כל השהייה שלכם ביפן.',
  },
];

export const Services = (): JSX.Element => (
  <Section className="border-y border-line bg-white">
    <SectionHeader
      align="start"
      eyebrow="מה אנחנו עושים"
      title="כל מה שצריך לטיול ביפן, במקום אחד"
    />
    <ol className="grid grid-cols-1 gap-5 tb:gap-6 min-[860px]:grid-cols-3">
      {services.map(({ title, text }, index) => (
        <li key={title} className="ds-card rounded-2xl bg-page p-6 tb:p-8">
          <span aria-hidden className="text-sm font-bold text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-2 text-xl font-extrabold text-ink">{title}</h3>
          <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
        </li>
      ))}
    </ol>
    <div className="mt-8 flex justify-start">
      <ButtonLink href={`/${Routes.JAPAN_PLANING_TRIP}`}>
        איך התהליך עובד
      </ButtonLink>
    </div>
  </Section>
);
