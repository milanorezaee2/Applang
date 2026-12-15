import { ARABIC_A2_INVENTORY } from './a2Inventory';
import { ARABIC_A2_CONTENT } from './a2Sequenced.generated';
import type { ArabicLesson } from './content';

export const ARABIC_A2_LESSONS: ArabicLesson[] = ARABIC_A2_INVENTORY.map((slot) => {
  const content = ARABIC_A2_CONTENT[slot.id];
  if (
    !content ||
    slot.sentenceIds.length !== 8 ||
    slot.sentenceIds.some((sid, i) => sid !== content.sentences[i].id) ||
    slot.dialogueLength !== content.dialogue.length
  ) {
    throw Error(`Arabic A2 stable inventory changed: ${slot.id}`);
  }
  return {
    id: slot.id,
    levelId: slot.levelId,
    durationMinutes: slot.durationMinutes,
    ...content,
  };
}).sort((a, b) => a.order - b.order);
