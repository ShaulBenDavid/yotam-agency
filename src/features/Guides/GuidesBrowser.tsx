'use client';

import React, { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import type { Guide } from './guides.data';
import { GuideCard } from './GuideCard';

const ALL = 'הכל';

interface GuidesBrowserProps {
  guides: Guide[];
  categories: string[];
}

/** "All guides" grid with topic filters (only topics that have guides). */
export const GuidesBrowser = ({
  guides,
  categories,
}: GuidesBrowserProps): JSX.Element => {
  const [active, setActive] = useState(ALL);
  const shown =
    active === ALL ? guides : guides.filter((g) => g.category === active);
  const filters = [ALL, ...categories];

  return (
    <div className="flex flex-col gap-6">
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="סינון לפי נושא"
          className="flex flex-wrap gap-2"
        >
          {filters.map((label) => {
            const isActive = label === active;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(label)}
                className={twMerge(
                  'min-h-[44px] rounded-full border-[1.5px] px-[18px] text-[15px] font-medium transition-colors',
                  isActive
                    ? 'border-primary-950 bg-primary-950 text-white'
                    : 'border-line bg-surface text-primary-950 hover:border-primary-950/40'
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
      <ul className="grid grid-cols-1 gap-6 tb:grid-cols-2 md:grid-cols-3">
        {shown.map((guide) => (
          <li key={guide.id}>
            <GuideCard guide={guide} />
          </li>
        ))}
      </ul>
    </div>
  );
};
