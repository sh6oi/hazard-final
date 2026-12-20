import { RotateCcw } from 'lucide-react';
import type { ScoreValue, StudentRecord } from '../types/attendance';

interface StudentReportCardProps {
  student: StudentRecord;
  onNewSearch: () => void;
}

function getScoreAccent(score: ScoreValue): { valueText: string; divider: string } {
  if (score === 5) {
    return { valueText: 'text-score-full', divider: 'bg-score-full/15' };
  }
  if (score === 4) {
    return { valueText: 'text-accent', divider: 'bg-accent/15' };
  }
  if (score === 3) {
    return { valueText: 'text-score-mid', divider: 'bg-score-mid/15' };
  }
  return { valueText: 'text-score-low', divider: 'bg-score-low/15' };
}

export function StudentReportCard({ student, onNewSearch }: StudentReportCardProps) {
  const accent = getScoreAccent(student.score);

  return (
    <article
      aria-label={`درجة الطالب ${student.name}`}
      className="animate-score-reveal w-full overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-[0_18px_46px_-22px_rgba(15,37,55,0.2)]"
    >
      <div className="px-6 pb-7 pt-8 text-center sm:px-8 sm:pb-8 sm:pt-9">
        <p className="text-xs font-medium text-ink-muted sm:text-sm">اسم الطالب</p>

        <h2 className="mt-1.5 text-balance text-xl font-bold leading-snug text-ink sm:text-2xl">
          {student.name}
        </h2>

        <div className={`mx-auto my-6 h-px w-20 ${accent.divider}`} aria-hidden="true" />

        <p className="text-xs font-medium text-ink-secondary sm:text-sm">
          درجة مادة المخاطر العملي
        </p>

        <div
          className="mt-3 inline-flex items-baseline justify-center gap-2"
          dir="ltr"
          aria-label={`${student.score} من 5`}
        >
          <span
            className={`font-mono text-[4rem] font-bold leading-none tabular-nums sm:text-[4.5rem] ${accent.valueText}`}
          >
            {student.score}
          </span>
          <span className="font-mono text-2xl font-medium text-ink-muted tabular-nums sm:text-[1.75rem]">
            / 5
          </span>
        </div>
      </div>

      <div className="border-t border-line bg-surface-subtle px-5 py-3.5 text-center">
        <button
          type="button"
          onClick={onNewSearch}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-accent"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>بحث عن اسم آخر</span>
        </button>
      </div>
    </article>
  );
}
