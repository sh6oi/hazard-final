import { buildHighlightSegments } from '../utils/arabic';

interface HighlightedNameProps {
  name: string;
  query: string;
}

export function HighlightedName({ name, query }: HighlightedNameProps) {
  const segments = buildHighlightSegments(name, query);
  return (
    <>
      {segments.map((segment, index) =>
        segment.highlighted ? (
          <mark
            key={index}
            className="rounded-sm bg-accent-soft px-0.5 text-accent font-semibold"
          >
            {segment.text}
          </mark>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
