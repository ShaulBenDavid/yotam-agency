import { Routes } from '@/routes';
import { City } from './city.types';
import type { Base, Block, Image, Slug } from './common.types';

export interface PostImage extends Image {
  alt?: string;
  caption?: string;
}

export interface PostFaqItem {
  _key?: string;
  question: string;
  answer: string;
}

export interface Post extends Base {
  country: Routes.SRI_LANKA | Routes.THAILAND | Routes.JAPAN;
  city: City;
  body: Block[];
  mainImage: PostImage;
  slug: Slug;
  title: string;
  description: string;
  // Guide fields (all optional; older posts don't have them).
  subtitle?: string;
  category?: string;
  featured?: boolean;
  publishedAt?: string;
  updatedAt?: string;
  summary?: string[];
  faq?: PostFaqItem[];
  relatedPosts?: Post[];
  seoTitle?: string;
  seoDescription?: string;
}
