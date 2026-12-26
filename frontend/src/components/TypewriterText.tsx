import React, { useEffect, useMemo, useState } from "react";

interface TypewriterTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterType?: number;
  pauseAfterDelete?: number;
  className?: string;
  caretClassName?: string;
}

function splitGraphemes(text: string): string[] {
  const IntlAny = Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: "grapheme" },
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };
  if (typeof IntlAny.Segmenter === "function") {
    const segmenter = new IntlAny.Segmenter(undefined, {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  phrases,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseAfterType = 1500,
  pauseAfterDelete = 250,
  className = "",
  caretClassName = "bg-[#DF8764]",
}) => {
  const phrasesKey = phrases.join("\0");

  const segmentedPhrases = useMemo(
    () => phrases.map((p) => splitGraphemes(p)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [phrasesKey],
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset only when actual phrase text changes (e.g., EN <-> KH switch)
  useEffect(() => {
    setPhraseIndex(0);
    setCharCount(0);
    setIsDeleting(false);
  }, [phrasesKey]);

  useEffect(() => {
    if (segmentedPhrases.length === 0) return;
    const current = segmentedPhrases[phraseIndex % segmentedPhrases.length];

    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charCount >= current.length) {
      delay = pauseAfterType;
    } else if (isDeleting && charCount <= 0) {
      delay = pauseAfterDelete;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((idx) => (idx + 1) % segmentedPhrases.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    charCount,
    isDeleting,
    phraseIndex,
    segmentedPhrases,
    typingSpeed,
    deletingSpeed,
    pauseAfterType,
    pauseAfterDelete,
  ]);

  const activeSegments =
    segmentedPhrases[phraseIndex % segmentedPhrases.length] ?? [];
  const displayed = activeSegments.slice(0, charCount).join("");

  return (
    <span className={`whitespace-pre-wrap ${className}`}>
      {displayed}
      <span
        aria-hidden="true"
        className={`inline-block w-[3px] h-[0.92em] ml-1 -mb-[0.1em] rounded-full animate-caret-blink ${caretClassName}`}
      />
    </span>
  );
};
