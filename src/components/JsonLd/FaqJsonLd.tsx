import React from 'react';

type FaqJsonLdProps = {
  items: { question: string; answer: string }[];
};

/** FAQPage schema for the questions shown at the end of a guide. */
export const FaqJsonLd = ({ items }: FaqJsonLdProps): JSX.Element => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
};
