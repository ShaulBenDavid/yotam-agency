import React from 'react';

export interface TrustItem {
  title: string;
  text: string;
}

export const defaultTrustItems: TrustItem[] = [
  { title: '5.0 בגוגל', text: 'ביקורות של מטיילים' },
  { title: 'היכרות מעמיקה עם יפן', text: 'ידע מקומי ועדכני מהשטח' },
  { title: 'מסלול שנבנה מאפס', text: 'לפי הקצב, התקציב והסגנון שלכם' },
  { title: 'ליווי אישי ומלא', text: 'לאורך כל הטיול ביפן' },
];

interface TrustStripProps {
  items?: TrustItem[];
}

export const TrustStrip = ({
  items = defaultTrustItems,
}: TrustStripProps): JSX.Element => (
  <section aria-label="למה FlySan" className="border-b border-line bg-white">
    <ul className="ds-container grid grid-cols-2 gap-x-4 gap-y-5 py-6 tb:grid-cols-4 tb:gap-6 tb:py-8">
      {items.map(({ title, text }) => (
        <li key={title}>
          <p className="text-[15px] font-extrabold text-ink tb:text-[17px]">
            {title}
          </p>
          <p className="text-[13px] text-ink-muted tb:text-[15px]">{text}</p>
        </li>
      ))}
    </ul>
  </section>
);
