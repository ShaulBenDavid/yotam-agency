/** Topic filters on the Japan guides page, in display order. */
export const GUIDE_CATEGORIES = [
  'תכנון ראשוני',
  'עונות ומזג אוויר',
  'תחבורה',
  'לינה',
  'ערים ואזורים',
  'משפחות',
] as const;

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];
