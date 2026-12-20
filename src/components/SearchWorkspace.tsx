import { ArrowLeft, Search, X } from 'lucide-react';
import { forwardRef, type KeyboardEvent } from 'react';
import type { StudentRecord } from '../types/attendance';
import { HighlightedName } from './HighlightedName';

interface SearchWorkspaceProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClearQuery: () => void;
  suggestions: StudentRecord[];
  activeSuggestionIndex: number;
  onActiveSuggestionIndexChange: (index: number) => void;
  onSelectStudent: (student: StudentRecord) => void;
  onSubmitTopMatch: () => void;
  validationMessage: string | null;
  selectedStudentId: string | null;
}

export const SearchWorkspace = forwardRef<HTMLInputElement, SearchWorkspaceProps>(
  function SearchWorkspace(
    {
      query,
      onQueryChange,
      onClearQuery,
      suggestions,
      activeSuggestionIndex,
      onActiveSuggestionIndexChange,
      onSelectStudent,
      onSubmitTopMatch,
      validationMessage,
      selectedStudentId,
    },
    inputRef,
  ) {
    const trimmedQuery = query.trim();
    const showSuggestions = trimmedQuery.length > 0 && !selectedStudentId && suggestions.length > 0;
    const showNoMatch =
      trimmedQuery.length > 0 && !selectedStudentId && suggestions.length === 0 && !validationMessage;

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'ArrowDown') {
        if (!showSuggestions) return;
        e.preventDefault();
        onActiveSuggestionIndexChange(
          activeSuggestionIndex < suggestions.length - 1 ? activeSuggestionIndex + 1 : 0,
        );
      } else if (e.key === 'ArrowUp') {
        if (!showSuggestions) return;
        e.preventDefault();
        onActiveSuggestionIndexChange(
          activeSuggestionIndex > 0 ? activeSuggestionIndex - 1 : suggestions.length - 1,
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onSubmitTopMatch();
      } else if (e.key === 'Escape') {
        if (trimmedQuery) {
          onClearQuery();
        }
      }
    };

    const focusInput = () => {
      if (inputRef && 'current' in inputRef) {
        inputRef.current?.focus();
      }
    };

    return (
      <section aria-label="البحث عن الدرجة" className="w-full">
        {/* رأس الصفحة الأنيق والمتناسق للهاتف */}
        <header className="mb-7 text-center sm:mb-8">
          <p className="text-xs font-medium tracking-wide text-accent sm:text-sm">
            قسم تقنيات الأشعة
            <span className="mx-2 text-ink-muted" aria-hidden="true">
              ·
            </span>
            المرحلة الثالثة
          </p>

          <h1 className="mx-auto mt-2.5 max-w-md text-balance text-[1.65rem] font-bold leading-[1.35] tracking-tight text-ink sm:text-[2rem]">
            استعلام درجات مادة المخاطر العملي
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            ابحث بالاسم الأول أو الثاني أو الكامل لاستعراض درجة مادة المخاطر العملي
          </p>
        </header>

        {/* بطاقة البحث */}
        <div className="rounded-3xl border border-line/80 bg-surface p-4 shadow-[0_14px_40px_-20px_rgba(15,37,55,0.16)] sm:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmitTopMatch();
            }}
            className="flex flex-col gap-3"
          >
            <div className="relative">
              <Search
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="student-search-input"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck={false}
                placeholder="اكتب اسم الطالب هنا..."
                aria-label="اسم الطالب"
                aria-autocomplete="list"
                aria-controls="student-suggestions-list"
                className="min-h-[52px] w-full rounded-2xl border border-line-strong/80 bg-surface-subtle py-3.5 pl-12 pr-12 text-base text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:bg-surface focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    onClearQuery();
                    focusInput();
                  }}
                  aria-label="مسح الاسم"
                  className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-line/50 hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="min-h-[50px] w-full cursor-pointer whitespace-nowrap rounded-2xl bg-accent px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,93,143,0.55)] transition-all duration-150 hover:bg-accent-hover active:scale-[0.99]"
            >
              عرض الدرجة
            </button>
          </form>

          {/* رسالة التحقق */}
          {validationMessage && (
            <div
              role="alert"
              className="mt-4 rounded-2xl border border-[#f3c6c2] bg-score-low-bg px-4 py-3 text-center text-sm font-medium text-score-low"
            >
              {validationMessage}
            </div>
          )}

          {/* قائمة الأسماء المطابقة (الاسم فقط) */}
          {showSuggestions && (
            <ul
              id="student-suggestions-list"
              role="listbox"
              aria-label="الأسماء المطابقة"
              className="mt-4 max-h-64 divide-y divide-line overflow-y-auto rounded-2xl border border-line bg-surface"
            >
              {suggestions.map((student, index) => {
                const isActive = index === activeSuggestionIndex;
                return (
                  <li key={student.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => onSelectStudent(student)}
                      className={`flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-right text-[15px] font-medium text-ink transition-colors ${
                        isActive ? 'bg-accent-soft text-accent' : 'hover:bg-surface-subtle'
                      }`}
                    >
                      <span className="min-w-0 truncate">
                        <HighlightedName name={student.name} query={query} />
                      </span>
                      <ArrowLeft
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-accent' : 'text-ink-muted'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {/* لا توجد مطابقة */}
          {showNoMatch && (
            <div className="mt-4 rounded-2xl border border-[#f1dcb0] bg-score-mid-bg px-4 py-3.5 text-center text-sm text-score-mid">
              لم يتم العثور على طالب بهذا الاسم. جرّب كتابة الاسم الأول أو جزء منه.
            </div>
          )}
        </div>
      </section>
    );
  },
);
