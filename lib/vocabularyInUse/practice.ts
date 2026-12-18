// Deterministic practice generator for a vocabulary unit.
// Every question is derived from the unit's own words and example sentences,
// so the answer key always agrees with the study pages.

import type { ViuQuestion } from './questionTypes';
import type { ViuUnit } from './types';

function seedOf(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function makeRandom(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors<T>(pool: T[], answer: T, count: number, random: () => number): T[] {
  const others = shuffled(
    pool.filter((item) => item !== answer),
    random,
  );
  return others.slice(0, count);
}

function maskExample(example: string, headword: string): string | null {
  const index = example.toLowerCase().indexOf(headword.toLowerCase());
  if (index < 0) return null;
  return `${example.slice(0, index)}___${example.slice(index + headword.length)}`;
}

export function buildUnitPractice(unit: ViuUnit, questionCount = 6): ViuQuestion[] {
  const random = makeRandom(seedOf(unit.id));
  const words = unit.words;
  const questions: ViuQuestion[] = [];
  const meaningWords = shuffled(words, random).slice(0, 2);
  for (const word of meaningWords) {
    const options = shuffled(
      [word.fa, ...pickDistractors(words.map((item) => item.fa), word.fa, 2, random)],
      random,
    );
    questions.push({
      id: `${unit.id}-meaning-${word.en}`,
      kind: 'meaning',
      prompt: `معنیِ «${word.en}» چیست؟`,
      support: word.example,
      options,
      correctIndex: options.indexOf(word.fa),
      answer: word.fa,
      spokenFa: 'معنیِ این واژه چیست؟',
      spokenEn: word.en,
    });
  }
  const reverseWords = shuffled(
    words.filter((word) => !meaningWords.includes(word)),
    random,
  ).slice(0, 2);
  for (const word of reverseWords) {
    const options = shuffled(
      [word.en, ...pickDistractors(words.map((item) => item.en), word.en, 2, random)],
      random,
    );
    questions.push({
      id: `${unit.id}-word-${word.en}`,
      kind: 'word',
      prompt: `کدام واژه یعنی «${word.fa}»؟`,
      support: word.exampleFa,
      options,
      correctIndex: options.indexOf(word.en),
      answer: word.en,
      spokenFa: `کدام واژه یعنی «${word.fa}»؟`,
    });
  }
  const blankCandidates = shuffled(words, random);
  for (const word of blankCandidates) {
    if (questions.length >= questionCount) break;
    const masked = maskExample(word.example, word.en);
    if (!masked) continue;
    const options = shuffled(
      [word.en, ...pickDistractors(words.map((item) => item.en), word.en, 2, random)],
      random,
    );
    questions.push({
      id: `${unit.id}-blank-${word.en}`,
      kind: 'blank',
      prompt: masked,
      support: word.exampleFa,
      options,
      correctIndex: options.indexOf(word.en),
      answer: word.en,
      spokenFa: word.exampleFa,
      spokenEn: masked.replace('___', ', '),
    });
  }
  return questions.slice(0, questionCount);
}
