import type { StudentRecord } from '../types/attendance';

/**
 * توحيد النص العربي لتسهيل البحث وتجاهل التشكيل والهمزات والتاء المربوطة والمسافات الزائدة
 */
export function normalizeArabic(input: string): string {
  if (!input) return '';
  return input
    .toString()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/چ/g, 'ج')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeArabicQuery(query: string): string[] {
  return normalizeArabic(query).split(' ').filter(Boolean);
}

export function matchesStudentQuery(normalizedName: string, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  return tokens.every((token) => normalizedName.includes(token));
}

export function rankStudentMatches(
  students: readonly StudentRecord[],
  query: string,
): StudentRecord[] {
  const normalizedQuery = normalizeArabic(query);
  const tokens = tokenizeArabicQuery(query);
  if (tokens.length === 0) return [];

  const matched = students.filter((student) =>
    matchesStudentQuery(student.normalizedName, tokens),
  );

  return matched.sort((a, b) => {
    const aExact = a.normalizedName === normalizedQuery ? 0 : 1;
    const bExact = b.normalizedName === normalizedQuery ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;

    const aStarts = a.normalizedName.startsWith(normalizedQuery) ? 0 : 1;
    const bStarts = b.normalizedName.startsWith(normalizedQuery) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;

    const aFirstTokenStarts = a.normalizedName.startsWith(tokens[0]) ? 0 : 1;
    const bFirstTokenStarts = b.normalizedName.startsWith(tokens[0]) ? 0 : 1;
    if (aFirstTokenStarts !== bFirstTokenStarts) return aFirstTokenStarts - bFirstTokenStarts;

    if (a.normalizedName.length !== b.normalizedName.length) {
      return a.normalizedName.length - b.normalizedName.length;
    }

    return a.name.localeCompare(b.name, 'ar');
  });
}

/**
 * مقارنة اسمين بحيث يظهر الحرف المتشابه داخل الاسم الأصلي مظللاً عند العرض
 */
export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

export function buildHighlightSegments(name: string, query: string): HighlightSegment[] {
  const tokens = tokenizeArabicQuery(query);
  if (tokens.length === 0) return [{ text: name, highlighted: false }];

  // نرسم خريطة لكل محرف من الاسم الأصلي إلى النص الموحّد
  const normalizedChars: string[] = [];
  const origIndices: number[] = [];

  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    const norm = ch
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/چ/g, 'ج');
    if (norm) {
      normalizedChars.push(norm);
      origIndices.push(i);
    }
  }

  const normStr = normalizedChars.join('');
  const mask = new Array<boolean>(name.length).fill(false);

  for (const token of tokens) {
    let startPos = 0;
    while (startPos < normStr.length) {
      const idx = normStr.indexOf(token, startPos);
      if (idx === -1) break;
      for (let k = idx; k < idx + token.length; k++) {
        mask[origIndices[k]] = true;
      }
      startPos = idx + token.length;
    }
  }

  const segments: HighlightSegment[] = [];
  let currentText = '';
  let currentHighlight = mask[0] ?? false;

  for (let i = 0; i < name.length; i++) {
    if (mask[i] === currentHighlight) {
      currentText += name[i];
    } else {
      if (currentText) {
        segments.push({ text: currentText, highlighted: currentHighlight });
      }
      currentHighlight = mask[i];
      currentText = name[i];
    }
  }
  if (currentText) {
    segments.push({ text: currentText, highlighted: currentHighlight });
  }

  return segments;
}
