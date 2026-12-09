import type { Guide } from './guides.data';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BodyBlock = any;

/** Stable anchor for an H2 (drafts set one; Sanity headings use their key). */
export const headingId = (block: BodyBlock): string =>
  block.anchor ?? `section-${block._key}`;

export const blockText = (block: BodyBlock): string =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (block.children ?? []).map((c: any) => c.text).join('');

export const tableOfContents = (guide: Guide) =>
  guide.body
    .filter((b: BodyBlock) => b._type === 'block' && b.style === 'h2')
    .map((b: BodyBlock) => ({ id: headingId(b), title: blockText(b) }));
