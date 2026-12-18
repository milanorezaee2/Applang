// English Vocabulary in Use — level registry.
// Elementary (A2) ships complete; the other levels keep the book's section
// structure and receive their unit content next.

import type { ViuLevel, ViuLevelId, ViuSection, ViuUnit } from './types';
import { PRE_A1_SECTIONS } from './starterUnits';
import { A1_SECTIONS } from './beginnerUnits';
import { A1_PLUS_SECTIONS } from './beginnerPlusUnits';
import { ELEMENTARY_SECTIONS_A } from './elementaryUnitsA';
import { ELEMENTARY_SECTIONS_B } from './elementaryUnitsB';
import { ELEMENTARY_SECTIONS_C } from './elementaryUnitsC';

export const ELEMENTARY_SECTIONS: ViuSection[] = [
  ...ELEMENTARY_SECTIONS_A,
  ...ELEMENTARY_SECTIONS_B,
  ...ELEMENTARY_SECTIONS_C,
];

const outline = (id: string, title: string): ViuSection => ({ id, title, units: [] });

export const VOCABULARY_LEVELS: ViuLevel[] = [
  {
    id: 'pre-a1',
    cefr: 'Pre-A1',
    title: 'مقدماتی',
    titleEn: 'Starter',
    description: '۲۴ واحدِ نخستین واژه‌ها — شروع از صفر، با همان قالبِ واژه در بافت + تمرین + کلید',
    ready: true,
    sections: PRE_A1_SECTIONS,
  },
  {
    id: 'a1',
    cefr: 'A1',
    title: 'مبتدی',
    titleEn: 'Beginner',
    description: '۲۸ واحد واژه‌های ضروریِ روزمره برای زبان‌آموزِ مبتدی — همان قالب',
    ready: true,
    sections: A1_SECTIONS,
  },
  {
    id: 'a1-plus',
    cefr: 'A1+',
    title: 'مبتدی پیشرفته',
    titleEn: 'Beginner Plus',
    description: '۳۲ واحد برای گامِ بعدِ مبتدی: توصیف دقیق‌تر، فعل‌های عبارتی و ساخت‌واژه',
    ready: true,
    sections: A1_PLUS_SECTIONS,
  },
  {
    id: 'elementary',
    cefr: 'A2',
    title: 'پایه‌ای',
    titleEn: 'Elementary',
    description: '۶۰ واحد واژه‌های ضروری روزمره — همان ساختار کتاب Elementary',
    ready: true,
    sections: ELEMENTARY_SECTIONS,
  },
  {
    id: 'pre-intermediate',
    cefr: 'B1',
    title: 'پیش‌متوسط و متوسط',
    titleEn: 'Pre-intermediate & Intermediate',
    description: '۱۰۰ واحد برای گسترش دایره‌ی واژگان — ساختار کتاب سطح B1',
    ready: false,
    sections: [
      outline('b1-learning', 'یادگیری واژه'),
      outline('b1-world', 'دنیای اطراف'),
      outline('b1-people', 'مردم'),
      outline('b1-daily', 'زندگی روزمره'),
      outline('b1-education', 'آموزش و مطالعه'),
      outline('b1-leisure', 'تفریح و سرگرمی'),
      outline('b1-tourism', 'گردشگری'),
      outline('b1-communication', 'ارتباطات و فناوری'),
      outline('b1-social', 'مسائل اجتماعی'),
      outline('b1-concepts', 'مفاهیم'),
      outline('b1-functional', 'زبان کاربردی'),
      outline('b1-word-formation', 'ساخت‌واژه'),
      outline('b1-phrase-building', 'ساخت عبارت'),
      outline('b1-key-verbs', 'افعال کلیدی'),
      outline('b1-words-grammar', 'واژه‌ها و دستور زبان'),
      outline('b1-linking', 'اتصال و ربط'),
      outline('b1-style', 'سبک و رسمیت'),
    ],
  },
  {
    id: 'upper-intermediate',
    cefr: 'B2',
    title: 'پیشرفته‌ی متوسط',
    titleEn: 'Upper-Intermediate',
    description: '۱۰۰+ واحد واژه‌های دقیق‌تر و کمتر رایج — ساختار کتاب سطح B2',
    ready: false,
    sections: [
      outline('b2-learning', 'یادگیری مؤثر واژگان'),
      outline('b2-topics', 'موضوع‌ها'),
      outline('b2-feelings', 'احساسات و اعمال'),
      outline('b2-concepts', 'مفاهیم پایه'),
      outline('b2-linking', 'کلمات ربط'),
      outline('b2-word-formation', 'ساخت‌واژه'),
      outline('b2-pronunciation', 'واژه‌ها و تلفظ'),
      outline('b2-counting', 'شمردن آدم‌ها و چیزها'),
      outline('b2-phrasal', 'فعل‌های عبارتی و عبارت‌های فعلی'),
      outline('b2-styles', 'گونه‌ها و سبک‌ها'),
    ],
  },
  {
    id: 'advanced',
    cefr: 'C1–C2',
    title: 'پیشرفته',
    titleEn: 'Advanced',
    description: '۱۰۰+ واحد برای بیان دقیق و نزدیک به زبان مادری — ساختار کتاب Advanced',
    ready: false,
    sections: [
      outline('c1-work', 'کار و تحصیل'),
      outline('c1-people', 'مردم و روابط'),
      outline('c1-leisure', 'تفریح و سبک زندگی'),
      outline('c1-travel', 'سفر'),
      outline('c1-environment', 'محیط‌زیست'),
      outline('c1-society', 'جامعه و نهادها'),
      outline('c1-media', 'رسانه'),
      outline('c1-health', 'سلامت'),
      outline('c1-technology', 'فناوری'),
      outline('c1-concepts', 'مفاهیم پایه'),
      outline('c1-functional', 'واژگان کاربردی'),
      outline('c1-meanings', 'واژه‌ها و معانی'),
      outline('c1-figurative', 'اصطلاحات ثابت و زبان استعاری'),
      outline('c1-variation', 'گوناگونی زبان'),
    ],
  },
];

export function findViuLevel(levelId: string): ViuLevel | null {
  return VOCABULARY_LEVELS.find((level) => level.id === levelId) ?? null;
}

export function findViuUnit(unitId: string): {
  level: ViuLevel;
  section: ViuSection;
  unit: ViuUnit;
} | null {
  for (const level of VOCABULARY_LEVELS) {
    for (const section of level.sections) {
      const unit = section.units.find((item) => item.id === unitId);
      if (unit) return { level, section, unit };
    }
  }
  return null;
}

export function unitsOfLevel(level: ViuLevel): ViuUnit[] {
  return level.sections.flatMap((section) => section.units);
}

export function totalUnits(level: ViuLevel): number {
  return unitsOfLevel(level).length;
}

export type { ViuLevel, ViuLevelId, ViuSection, ViuUnit } from './types';
