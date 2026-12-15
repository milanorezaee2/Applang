import { ARABIC_A1_INVENTORY } from './a1Inventory';
import { ARABIC_A1_CONTENT } from './a1Sequenced.generated';
import type { ArabicLesson } from './content';

export const ARABIC_A1_LESSONS: ArabicLesson[] = ARABIC_A1_INVENTORY.map((slot) => {
  const content = ARABIC_A1_CONTENT[slot.id];
  if (
    !content ||
    slot.sentenceIds.length !== 8 ||
    slot.sentenceIds.some((sid, i) => sid !== content.sentences[i].id) ||
    slot.dialogueLength !== content.dialogue.length
  ) {
    throw Error(`Arabic A1 stable inventory changed: ${slot.id}`);
  }
  return {
    id: slot.id,
    levelId: slot.levelId,
    durationMinutes: slot.durationMinutes,
    ...content,
  };
}).sort((a, b) => a.order - b.order);
