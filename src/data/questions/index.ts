import type { Question, Quiz } from '../../types';

import { poolCh01 } from './pool-ch01';
import { poolCh02 } from './pool-ch02';
import { poolCh03 } from './pool-ch03';
import { poolCh04 } from './pool-ch04';
import { poolCh05 } from './pool-ch05';
import { poolCh06 } from './pool-ch06';
import { poolCh07 } from './pool-ch07';
import { poolCh08 } from './pool-ch08';
import { poolCh09 } from './pool-ch09';
import { poolCh10 } from './pool-ch10';
import { poolBonus } from './pool-bonus';

// ---------------------------------------------------------------------------
// Master question pool — 500 questions (420 main + 80 bonus)
// ---------------------------------------------------------------------------
export const ALL_QUESTIONS: Question[] = [
  ...poolCh01,
  ...poolCh02,
  ...poolCh03,
  ...poolCh04,
  ...poolCh05,
  ...poolCh06,
  ...poolCh07,
  ...poolCh08,
  ...poolCh09,
  ...poolCh10,
  ...poolBonus,
];

// Quick lookup map: questionId -> Question
const questionMap = new Map<string, Question>(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

// ---------------------------------------------------------------------------
// Quiz generation — 21 quizzes, 20 questions each, 420 total (no repeats)
//
// Distribution per quiz: 2 questions from each of the 10 chapters = 20
// Each chapter has exactly 42 questions. 42 / 21 quizzes = 2 per quiz.
// Questions are assigned sequentially: quiz 1 gets questions 1-2 from each
// chapter, quiz 2 gets questions 3-4, etc. This guarantees every question
// appears in exactly one quiz and no question is repeated.
// ---------------------------------------------------------------------------

const CHAPTERS = [
  { pool: poolCh01, perQuiz: 2 },
  { pool: poolCh02, perQuiz: 2 },
  { pool: poolCh03, perQuiz: 2 },
  { pool: poolCh04, perQuiz: 2 },
  { pool: poolCh05, perQuiz: 2 },
  { pool: poolCh06, perQuiz: 2 },
  { pool: poolCh07, perQuiz: 2 },
  { pool: poolCh08, perQuiz: 2 },
  { pool: poolCh09, perQuiz: 2 },
  { pool: poolCh10, perQuiz: 2 },
] as const;

const MAIN_QUIZ_COUNT = 21;
const BONUS_QUIZ_COUNT = 4;
const BONUS_QS_PER_QUIZ = 20;

const QUIZ_TITLES: string[] = [
  'Rights, History & Government Basics',
  'Confederation & Canadian Identity',
  'Democracy, Law & National Symbols',
  'Citizenship Duties & Freedoms',
  'From New France to Modern Canada',
  'Parliament, Elections & Justice',
  'Aboriginal Peoples & Multiculturalism',
  'Wars, Peacekeeping & the Charter',
  'Federal System & Regional Canada',
  'Economy, Trade & Natural Resources',
  'The Canadian Mosaic',
  'Constitution, Monarchy & Rights',
  'Explorers, Railways & Nation Building',
  'Government Structure & Responsibilities',
  'Symbols, Celebrations & Heritage',
  'Modern History & Social Change',
  'Courts, Police & Rule of Law',
  'Provinces, Territories & Capitals',
  'Elections, Voting & Democracy',
  'Economy, Innovation & Energy',
  'Comprehensive Review',
  // Bonus quizzes (gap practice)
  'Bonus: Rights, Treaties & Magna Carta',
  'Bonus: New France & Colonial History',
  'Bonus: Cold War, Economy & Trade',
  'Bonus: Regions, Symbols & Government',
];

function buildQuizzes(): Quiz[] {
  const quizzes: Quiz[] = [];

  // Main quizzes (1-21): 2 questions per chapter per quiz
  for (let quizIdx = 0; quizIdx < MAIN_QUIZ_COUNT; quizIdx++) {
    const questionIds: string[] = [];

    for (const chapter of CHAPTERS) {
      const startIdx = quizIdx * chapter.perQuiz;
      for (let j = 0; j < chapter.perQuiz; j++) {
        const q = chapter.pool[startIdx + j];
        if (q) {
          questionIds.push(q.id);
        }
      }
    }

    quizzes.push({
      id: `quiz-${String(quizIdx + 1).padStart(2, '0')}`,
      number: quizIdx + 1,
      title: QUIZ_TITLES[quizIdx] ?? `Practice Quiz ${quizIdx + 1}`,
      questionIds,
    });
  }

  // Bonus quizzes (22-25): 20 questions each from the bonus pool
  for (let bIdx = 0; bIdx < BONUS_QUIZ_COUNT; bIdx++) {
    const quizNum = MAIN_QUIZ_COUNT + bIdx + 1;
    const startIdx = bIdx * BONUS_QS_PER_QUIZ;
    const questionIds: string[] = [];

    for (let j = 0; j < BONUS_QS_PER_QUIZ; j++) {
      const q = poolBonus[startIdx + j];
      if (q) {
        questionIds.push(q.id);
      }
    }

    quizzes.push({
      id: `quiz-${String(quizNum).padStart(2, '0')}`,
      number: quizNum,
      title: QUIZ_TITLES[quizNum - 1] ?? `Bonus Quiz ${bIdx + 1}`,
      questionIds,
    });
  }

  return quizzes;
}

export const QUIZZES: Quiz[] = buildQuizzes();

// ---------------------------------------------------------------------------
// Helper: resolve a Quiz into its full Question objects
// ---------------------------------------------------------------------------
export function getQuizQuestions(quiz: Quiz): Question[] {
  return quiz.questionIds
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => q !== undefined);
}

// ---------------------------------------------------------------------------
// Re-export pools for direct access when needed
// ---------------------------------------------------------------------------
export {
  poolCh01,
  poolCh02,
  poolCh03,
  poolCh04,
  poolCh05,
  poolCh06,
  poolCh07,
  poolCh08,
  poolCh09,
  poolCh10,
  poolBonus,
};
