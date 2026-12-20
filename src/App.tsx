import { useCallback, useRef } from 'react';
import { SearchWorkspace } from './components/SearchWorkspace';
import { StudentReportCard } from './components/StudentReportCard';
import { useStudentSearch } from './hooks/useStudentSearch';
import type { StudentRecord } from './types/attendance';

export default function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    query,
    setQuery,
    selectedStudent,
    selectStudent,
    clearAll,
    clearQueryOnly,
    suggestions,
    activeSuggestionIndex,
    setActiveSuggestionIndex,
    validationMessage,
    submitTopMatch,
  } = useStudentSearch();

  const scrollToResult = useCallback(() => {
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }, []);

  const handleSelectStudent = useCallback(
    (student: StudentRecord) => {
      selectStudent(student);
      scrollToResult();
    },
    [scrollToResult, selectStudent],
  );

  const handleSubmit = useCallback(() => {
    const matched = submitTopMatch();
    if (matched) {
      scrollToResult();
    }
  }, [scrollToResult, submitTopMatch]);

  const handleNewSearch = useCallback(() => {
    clearAll();
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
  }, [clearAll]);

  return (
    <div className="flex min-h-[100svh] flex-col px-4 py-8 sm:px-6 sm:py-12">
      <main className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center gap-5">
        <SearchWorkspace
          ref={inputRef}
          query={query}
          onQueryChange={setQuery}
          onClearQuery={clearQueryOnly}
          suggestions={suggestions}
          activeSuggestionIndex={activeSuggestionIndex}
          onActiveSuggestionIndexChange={setActiveSuggestionIndex}
          onSelectStudent={handleSelectStudent}
          onSubmitTopMatch={handleSubmit}
          validationMessage={validationMessage}
          selectedStudentId={selectedStudent?.id ?? null}
        />

        <div ref={resultRef}>
          {selectedStudent && (
            <StudentReportCard
              student={selectedStudent}
              onNewSearch={handleNewSearch}
            />
          )}
        </div>
      </main>

      <footer className="mt-10 text-center text-xs text-ink-muted">
        قسم تقنيات الأشعة — المرحلة الثالثة
      </footer>
    </div>
  );
}
