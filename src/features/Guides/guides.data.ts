import type { StaticImageData } from 'next/image';
import { client } from '@/sanity/sanity.client';
import { forUrl } from '@/sanity/sanity.utils';
import { postQuery, postsQuery } from '@/sanity/queries/post/post.queries';
import type { PostPageResponse } from '@/sanity/queries/post';
import type { Post, PostFaqItem } from '@/sanity/types';
import { showDrafts } from '@/sanity/drafts';
import { draftGuides, type DraftGuide } from '@/sanity/drafts/draftGuides';

export interface GuideImage {
  src: string | StaticImageData;
  alt: string;
  caption?: string;
}

/** One shape for guides from Sanity and preview-only drafts. */
export interface Guide {
  id: string;
  slug: string;
  country: string;
  title: string;
  subtitle?: string;
  description: string;
  category?: string;
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
  image?: GuideImage;
  summary: string[];
  // Portable Text blocks (same structure for Sanity and drafts).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any[];
  faq: PostFaqItem[];
  relatedSlugs: string[];
  seoTitle?: string;
  seoDescription?: string;
  readingMinutes: number;
  isDraft: boolean;
}

const plainText = (blocks: Guide['body']): string =>
  blocks
    .map((b) =>
      b._type === 'block'
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          b.children?.map((c: any) => c.text).join('')
        : (b.text ?? '')
    )
    .join(' ');

const readingMinutes = (blocks: Guide['body'], extra: string[] = []) => {
  const words = `${plainText(blocks)} ${extra.join(' ')}`
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

const fromPost = (post: Post): Guide => {
  const body = post.body ?? [];
  return {
    id: post._id,
    slug: post.slug?.current,
    country: post.country,
    title: post.title,
    subtitle: post.subtitle,
    description: post.description ?? '',
    category: post.category,
    featured: !!post.featured,
    publishedAt: post.publishedAt ?? post._createdAt,
    updatedAt: post.updatedAt ?? post._updatedAt ?? post._createdAt,
    image: post.mainImage?.asset
      ? {
          src: forUrl(post.mainImage).width(1600).auto('format').url(),
          alt: post.mainImage.alt ?? '',
          caption: post.mainImage.caption,
        }
      : undefined,
    summary: post.summary ?? [],
    body,
    faq: post.faq ?? [],
    relatedSlugs: (post.relatedPosts ?? [])
      .map((related) => related?.slug?.current)
      .filter(Boolean),
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    readingMinutes: readingMinutes(body),
    isDraft: false,
  };
};

// "[text](href)" inside draft paragraphs becomes a Portable Text link.
const toSpans = (text: string, key: string) => {
  const children: object[] = [];
  const markDefs: object[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let n = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      children.push({
        _type: 'span',
        _key: `${key}s${n++}`,
        text: text.slice(last, match.index),
        marks: [],
      });
    }
    const linkKey = `${key}l${n}`;
    markDefs.push({ _type: 'link', _key: linkKey, href: match[2] });
    children.push({
      _type: 'span',
      _key: `${key}s${n++}`,
      text: match[1],
      marks: [linkKey],
    });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    children.push({
      _type: 'span',
      _key: `${key}s${n}`,
      text: text.slice(last),
      marks: [],
    });
  }
  return { children, markDefs };
};

const draftBody = (draft: DraftGuide): Guide['body'] =>
  draft.body.flatMap((node, i): object[] => {
    const key = `${draft.slug}-${i}`;
    switch (node.t) {
      case 'p':
        return [
          {
            _type: 'block',
            _key: key,
            style: 'normal',
            ...toSpans(node.text, key),
          },
        ];
      case 'h2':
        return [
          {
            _type: 'block',
            _key: key,
            style: 'h2',
            anchor: node.id,
            ...toSpans(node.text, key),
          },
        ];
      case 'ul':
        return node.items.map((item, j) => ({
          _type: 'block',
          _key: `${key}-${j}`,
          style: 'normal',
          listItem: 'bullet',
          level: 1,
          ...toSpans(item, `${key}-${j}`),
        }));
      case 'tip':
        return [
          { _type: 'callout', _key: key, title: node.title, text: node.text },
        ];
      case 'cta':
        return [{ _type: 'guideCta', _key: key, text: node.text }];
      case 'img':
        return [
          {
            _type: 'image',
            _key: key,
            asset: { _type: 'reference', _ref: node.asset },
            alt: node.alt,
            caption: node.caption,
          },
        ];
      default:
        return [];
    }
  });

const fromDraft = (draft: DraftGuide): Guide => {
  const body = draftBody(draft);
  return {
    id: `draft-${draft.slug}`,
    slug: draft.slug,
    country: draft.country,
    title: draft.title,
    subtitle: draft.subtitle,
    description: draft.description,
    category: draft.category,
    featured: !!draft.featured,
    publishedAt: draft.publishedAt,
    updatedAt: draft.updatedAt,
    image: {
      src: forUrl({ asset: { _ref: draft.image.asset } })
        .width(1600)
        .auto('format')
        .url(),
      alt: draft.image.alt,
      caption: draft.image.caption,
    },
    summary: draft.summary,
    body,
    faq: draft.faq,
    relatedSlugs: draft.related,
    seoTitle: draft.seoTitle,
    seoDescription: draft.seoDescription,
    readingMinutes: readingMinutes(body, draft.summary),
    isDraft: true,
  };
};

const drafts = (): Guide[] => (showDrafts ? draftGuides.map(fromDraft) : []);

const byUpdatedDesc = (a: Guide, b: Guide) =>
  b.updatedAt.localeCompare(a.updatedAt);

/** All guides of a country, newest update first. Drafts on previews only. */
export const getGuides = async (country: string): Promise<Guide[]> => {
  const posts: PostPageResponse[] = await client.fetch(postsQuery, {
    slug: country,
  });
  const published = (posts ?? []).filter((p) => p?.slug?.current).map(fromPost);
  const extra = drafts().filter(
    (d) => d.country === country && !published.some((p) => p.slug === d.slug)
  );
  return [...published, ...extra].sort(byUpdatedDesc);
};

export const getGuide = async (slug: string): Promise<Guide | undefined> => {
  const post: PostPageResponse | null = await client.fetch(postQuery, { slug });
  if (post?.slug?.current) return fromPost(post);
  return drafts().find((d) => d.slug === slug);
};

/** Slugs of preview-only drafts, for static generation on previews. */
export const getDraftGuideParams = (): { country: string; slug: string }[] =>
  drafts().map(({ country, slug }) => ({ country, slug }));

/** Picks up to three related guides: chosen ones first, then the newest. */
export const pickRelated = (guide: Guide, all: Guide[]): Guide[] => {
  const others = all.filter((g) => g.slug !== guide.slug);
  const chosen = guide.relatedSlugs
    .map((slug) => others.find((g) => g.slug === slug))
    .filter((g): g is Guide => !!g);
  const rest = others.filter((g) => !chosen.includes(g));
  return [...chosen, ...rest].slice(0, 3);
};

export const formatHebrewDate = (iso: string): string =>
  new Intl.DateTimeFormat('he-IL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jerusalem',
  }).format(new Date(iso));
