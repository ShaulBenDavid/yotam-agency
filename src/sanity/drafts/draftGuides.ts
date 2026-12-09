import type { PostFaqItem } from '@/sanity/types';
import { Routes } from '@/routes';

/**
 * Japan guides that are still waiting for approval.
 *
 * They are shown on Vercel preview deployments (and local dev) only, through
 * the same page templates as guides published in Sanity, so the design and
 * the text can be reviewed in place. Nothing here reaches flysan.co.il.
 *
 * Once a guide is approved and published in Sanity, delete it from this file.
 * Photos for a draft are uploaded to Sanity first and referenced by asset id,
 * so previews render them exactly as the published guide will.
 *
 * Empty: the first three Japan guides were published in Sanity on
 * 9 December 2026.
 */

type DraftNode =
  | { t: 'p'; text: string }
  | { t: 'h2'; id: string; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'tip'; title?: string; text: string }
  | { t: 'cta'; text: string }
  | { t: 'img'; asset: string; alt: string; caption: string };

export interface DraftGuide {
  slug: string;
  country: Routes.JAPAN;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  featured?: boolean;
  publishedAt: string;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  image: { asset: string; alt: string; caption: string };
  summary: string[];
  body: DraftNode[];
  faq: PostFaqItem[];
  related: string[];
}

export const draftGuides: DraftGuide[] = [];
