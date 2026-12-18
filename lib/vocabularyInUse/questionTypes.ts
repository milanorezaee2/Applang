export type ViuQuestion = {
  id: string;
  kind: 'meaning' | 'word' | 'blank';
  prompt: string;
  support?: string;
  options: string[];
  correctIndex: number;
  answer: string;
  spokenFa?: string;
  spokenEn?: string;
};
