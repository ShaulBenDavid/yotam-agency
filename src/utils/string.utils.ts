export const isRtl = (text: string): boolean => {
  const rtlCharRegex = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
  return rtlCharRegex.test(text);
};

const decorativeEmojiPattern =
  /(?:\p{Regional_Indicator}|(?![\u00A9\u00AE\u2122])\p{Extended_Pictographic})(?:\uFE0F|\uFE0E|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic})*/gu;

/**
 * Removes decorative emojis from CMS text at render time, without changing
 * the stored content. Line breaks are kept; leftover double spaces are tidied.
 */
export const stripDecorativeEmojis = <T extends string | undefined | null>(
  text: T
): T => {
  if (!text) return text;
  return text
    .replace(decorativeEmojiPattern, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]+([.,!?:;)])/g, '$1')
    .replace(/^[ \t]+|[ \t]+$/gm, '') as T;
};
