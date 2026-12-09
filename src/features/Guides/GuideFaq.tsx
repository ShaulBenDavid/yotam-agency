import React from 'react';
import { FiPlus } from 'react-icons/fi';
import type { PostFaqItem } from '@/sanity/types';

export const GUIDE_FAQ_ID = 'faq';

/** Native <details> accordion: works without JavaScript and is indexable. */
export const GuideFaq = ({ items }: { items: PostFaqItem[] }): JSX.Element => (
  <section aria-labelledby={GUIDE_FAQ_ID} className="flex flex-col gap-4">
    <h2
      id={GUIDE_FAQ_ID}
      className="mt-6 scroll-mt-28 text-2xl font-extrabold leading-tight text-ink tb:text-[28px]"
    >
      שאלות נפוצות
    </h2>
    <div className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <details
          key={item._key ?? item.question}
          open={index === 0}
          className="group rounded-xl border border-line bg-surface"
        >
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <FiPlus
              aria-hidden
              size={20}
              className="shrink-0 text-accent transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="px-5 pb-5 text-base leading-[1.8] text-ink-soft">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  </section>
);
