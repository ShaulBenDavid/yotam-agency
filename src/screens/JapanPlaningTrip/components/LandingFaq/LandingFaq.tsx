import React from 'react';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';

const faqItems = [
  {
    question: 'כמה זמן מראש כדאי לפנות?',
    answer:
      'כמה שיותר מוקדם. פנייה מוקדמת, אפילו שנה לפני הטיסה, מאפשרת לשריין מחירים טובים יותר ולקבל יותר אפשרויות במלונות, במיוחד בעונות עמוסות כמו פריחת הדובדבן והשלכת. עם זאת, אפשר לפנות אלינו בכל שלב, גם עד שבועיים לפני הטיסה.',
  },
  {
    question: 'מה ההבדל בינכם לבין טיול מאורגן?',
    answer:
      'בטיול מאורגן המסלול, הקצב והמלונות נקבעים מראש לכל הקבוצה. אצלנו המסלול נבנה מאפס רק בשבילכם, לפי מה שאתם אוהבים, ואתם מטיילים בקצב שלכם, עם ליווי אישי ומלא לאורך כל הטיול ביפן.',
  },
  {
    question: 'אפשר לקבל רק מסלול, בלי הזמנות?',
    answer:
      'כן. אפשר להזמין מאיתנו רק את בניית המסלול ולסגור את ההזמנות בעצמכם, ואפשר גם שנדאג לכל ההזמנות בשבילכם.',
  },
  {
    question: 'מה קורה אם משהו משתבש במהלך הטיול?',
    answer:
      'אנחנו איתכם לאורך כל הטיול. אם משהו משתנה ברגע האחרון, פונים אלינו ונעזור לכם למצוא פתרון ולהתאים את המסלול.',
  },
  {
    question: 'האם אתם מזמינים גם טיסות?',
    answer: 'כן. אנחנו מזמינים גם טיסות, כך שאפשר לסגור את כל הטיול במקום אחד.',
  },
];

export const LandingFaq = (): JSX.Element => (
  <Section width="prose">
    <SectionHeader align="start" eyebrow="שאלות נפוצות" title="לפני שמתחילים" />
    <div className="flex flex-col">
      {faqItems.map(({ question, answer }) => (
        <details
          key={question}
          open
          className="group border-b border-line py-5 first:border-t"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-ink tb:text-lg [&::-webkit-details-marker]:hidden">
            {question}
            <span
              aria-hidden
              className="text-xl font-normal text-ink-muted transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft tb:text-base">
            {answer}
          </p>
        </details>
      ))}
    </div>
  </Section>
);
