// English Vocabulary in Use — data model.
// The course re-implements the book's structure (four CEFR levels, thematic units,
// "vocabulary in context" then practice then answer key) with freshly written content.

export type ViuWord = {
  en: string;
  fa: string;
  example: string;
  exampleFa: string;
};

export type ViuUnit = {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  words: ViuWord[];
};

export type ViuSection = {
  id: string;
  title: string;
  units: ViuUnit[];
};

export type ViuLevelId =
  | 'pre-a1'
  | 'a1'
  | 'a1-plus'
  | 'elementary'
  | 'pre-intermediate'
  | 'upper-intermediate'
  | 'advanced';

export type ViuLevel = {
  id: ViuLevelId;
  cefr: string;
  title: string;
  titleEn: string;
  description: string;
  ready: boolean;
  sections: ViuSection[];
};
