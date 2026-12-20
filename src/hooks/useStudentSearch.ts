import { useCallback, useEffect, useMemo, useState } from 'react';
import type { StudentRecord } from '../types/attendance';
import { rankStudentMatches } from '../utils/arabic';
import { ALL_STUDENTS } from '../utils/attendance';

export function useStudentSearch() {
  const [query, setQuery] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState<number>(-1);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);

  const studentById = useMemo(() => {
    const map = new Map<string, StudentRecord>();
    for (const student of ALL_STUDENTS) {
      map.set(student.id, student);
    }
    return map;
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return rankStudentMatches(ALL_STUDENTS, trimmed).slice(0, 20);
  }, [query]);

  const selectedStudent = useMemo(
    () => (selectedStudentId ? studentById.get(selectedStudentId) ?? null : null),
    [selectedStudentId, studentById],
  );

  useEffect(() => {
    setActiveSuggestionIndex(-1);
    if (query.trim()) {
      setValidationMessage(null);
    }
  }, [query]);

  const selectStudent = useCallback((student: StudentRecord) => {
    setSelectedStudentId(student.id);
    setQuery(student.name);
    setValidationMessage(null);
    setActiveSuggestionIndex(-1);
  }, []);

  const updateQuery = useCallback((value: string) => {
    setQuery(value);
    setActiveSuggestionIndex(-1);
    setValidationMessage(null);
    setSelectedStudentId(null);
  }, []);

  const clearAll = useCallback(() => {
    setQuery('');
    setSelectedStudentId(null);
    setActiveSuggestionIndex(-1);
    setValidationMessage(null);
  }, []);

  const clearQueryOnly = useCallback(() => {
    setQuery('');
    setSelectedStudentId(null);
    setActiveSuggestionIndex(-1);
    setValidationMessage(null);
  }, []);

  const submitTopMatch = useCallback(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSelectedStudentId(null);
      setValidationMessage('يرجى كتابة اسم الطالب أولاً.');
      return null;
    }

    if (activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]) {
      const chosen = suggestions[activeSuggestionIndex];
      selectStudent(chosen);
      return chosen;
    }

    if (suggestions.length > 0) {
      selectStudent(suggestions[0]);
      return suggestions[0];
    }

    setSelectedStudentId(null);
    setValidationMessage('لم يتم العثور على طالب بهذا الاسم. جرّب كتابة الاسم الأول أو جزء منه.');
    return null;
  }, [activeSuggestionIndex, query, selectStudent, suggestions]);

  return {
    query,
    setQuery: updateQuery,
    selectedStudent,
    selectStudent,
    clearAll,
    clearQueryOnly,
    suggestions,
    activeSuggestionIndex,
    setActiveSuggestionIndex,
    validationMessage,
    submitTopMatch,
  };
}
