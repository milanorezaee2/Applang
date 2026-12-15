/**
 * One rule that decides when a lesson item is practised as «انتخاب واژه» instead of sentence building.
 *
 * This is the rule the German/French/Spanish foundation lessons have always used, lifted out so
 * English, Russian, Arabic and Iraqi follow it exactly rather than each inventing their own:
 *
 *   • a word-track lesson (standalone words) always uses the choice page;
 *   • anywhere else, an item of one word — two at Pre-A1 — is too short to scramble into a sentence,
 *     so it uses the choice page too;
 *   • everything longer keeps the sentence builder.
 *
 * Punctuation is glued to the word before counting, so «Hello, Sara.» is two words, not three.
 */

export interface WordChoiceItem {
  id: string;
  text: string;
  fa: string;
}

/**
 * One option pool for every course: keep distractors from the same lesson first, then top up from
 * that course's own content when a short lesson does not contain four distinct choices. This avoids
 * rendering a lonely answer button while keeping every distractor in the learner's target language.
 */
export function wordChoiceOptions(
  item: WordChoiceItem,
  items: readonly WordChoiceItem[],
  courseItems: readonly WordChoiceItem[] = [],
): string[] {
  const unique = [...new Set([...items, ...courseItems].map(entry => entry.text))];
  const others = unique.filter(text => text !== item.text);
  if (!others.length) return [item.text];
  const index = Math.max(0, items.findIndex(entry => entry.id === item.id));
  const cut = index % others.length;
  const choices = [item.text, ...others.slice(cut), ...others.slice(0, cut)].slice(0, 4);
  // Stable per item, but not fixed at the first button in a short lesson that relies on course-level
  // distractors. This keeps the answer position varied without randomizing on every render.
  const stableItemHash = Array.from(`${item.id}:${item.text}`).reduce((sum, character) => (sum * 31 + character.charCodeAt(0)) >>> 0, 7);
  const offset = (index + stableItemHash) % choices.length;
  return [...choices.slice(offset), ...choices.slice(0, offset)];
}

/** Words in an item, with trailing punctuation attached to the word it belongs to. */
export function choiceWordCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.replace(/\s+([!?.;,:،؛؟])/g, '$1').split(/\s+/).length;
}

/**
 * `wordLesson` is the course's own notion of a standalone-word lesson (the Russian/Arabic/Iraqi word
 * track, or a starter course's `learningMode`). English has no word track, so it passes false and
 * relies on the length rule alone.
 */
export function usesWordChoice({ text, levelId, wordLesson = false }: { text: string; levelId: number; wordLesson?: boolean }): boolean {
  if (wordLesson) return true;
  return choiceWordCount(text) <= (levelId === 0 ? 2 : 1);
}
