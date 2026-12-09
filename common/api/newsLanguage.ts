/**
 * Language detection for Steam news items. Steam's GetNewsForApp has no
 * language parameter, and Dota 2's feed mixes in Russian-language community
 * and press posts, so we look at the text itself.
 */

const CYRILLIC = /\p{Script=Cyrillic}/gu;
const LETTER = /\p{L}/gu;
/** Letters used in Russian but not in Ukrainian. */
const RUSSIAN_ONLY = /[ыэъё]/iu;
/** Letters used in Ukrainian but not in Russian. */
const UKRAINIAN_ONLY = /[іїєґ]/iu;

/** Share of letters that must be Cyrillic before a text counts as Cyrillic. */
const CYRILLIC_THRESHOLD = 0.3;

/** Drop HTML tags, BBCode tags and URLs so markup doesn't skew the counts. */
function stripMarkup(text: string): string {
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/https?:\/\/\S+/g, " ");
}

/**
 * True when the text is mostly Cyrillic and reads as Russian. Ukrainian text
 * (і, ї, є, ґ without ы, э, ъ, ё) is kept.
 */
export function isRussianText(text: string): boolean {
  const plain = stripMarkup(text);
  const letters = plain.match(LETTER)?.length ?? 0;
  if (letters === 0) return false;

  const cyrillic = plain.match(CYRILLIC)?.length ?? 0;
  if (cyrillic / letters < CYRILLIC_THRESHOLD) return false;

  if (RUSSIAN_ONLY.test(plain)) return true;
  return !UKRAINIAN_ONLY.test(plain);
}

export function isRussianNewsItem(item: {
  title: string;
  contents: string;
}): boolean {
  return isRussianText(`${item.title}\n${item.contents}`);
}
