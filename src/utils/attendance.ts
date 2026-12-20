import { RAW_STUDENTS } from '../data/students';
import type { ScoreValue, StudentRecord, WeekCode } from '../types/attendance';
import { normalizeArabic } from './arabic';

export function getScoreFromPresent(present: number): ScoreValue {
  if (present === 9) return 5;
  if (present >= 6) return 4;
  if (present >= 3) return 3;
  if (present >= 1) return 2;
  return 0;
}

function countPresentWeeks(weeks: readonly WeekCode[]): number {
  let present = 0;
  for (let i = 0; i < weeks.length; i++) {
    if (Number(weeks[i]) === 0) present++;
  }
  return present;
}

/**
 * جميع سجلات الطلبة مع الدرجة المحسوبة من 5 فقط
 */
export const ALL_STUDENTS: readonly StudentRecord[] = RAW_STUDENTS.map(
  ([name, group, weeks], idx) => {
    const present = countPresentWeeks(weeks);
    return {
      id: `${group.toLowerCase()}-${idx + 1}`,
      name,
      normalizedName: normalizeArabic(name),
      score: getScoreFromPresent(present),
    };
  },
);
