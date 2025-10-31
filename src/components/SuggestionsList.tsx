
import type { Suggestion } from "../types/dic.model";

type Props = {
  open: boolean;
  suggestions: Suggestion[];
  activeIdx: number;
  onHover: (idx: number) => void;
  onPick: (word: string) => void;
};

export default function SuggestionsList({
  open,
  suggestions,
  activeIdx,
  onHover,
  onPick,
}: Props) {
  if (!open || suggestions.length === 0) return null;

  return (
    <ul
      role="listbox"
      className={[
        "absolute z-10 mt-1 w-full max-h-64 overflow-auto rounded-lg shadow-sm",
        "border bg-white text-zinc-900",
        "border-zinc-300",
        "dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700",
        "divide-y divide-zinc-100 dark:divide-zinc-700/60",
      ].join(" ")}
    >
      {suggestions.map((sug, i) => {
        const active = i === activeIdx;
        return (
          <li
            id={`sug-opt-${i}`}
            key={`${sug.word}-${i}`}
            role="option"
            aria-selected={active}
            onMouseEnter={() => onHover(i)}
            onMouseDown={(e) => e.preventDefault()} 
            onClick={() => onPick(sug.word)}
            className={[
              "px-3 py-2 cursor-pointer text-sm select-none transition-colors",
              active
                ? "bg-indigo-100 text-indigo-900 dark:bg-indigo-900/50 dark:text-indigo-200"
                : "bg-white text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100",
              "hover:bg-zinc-100 dark:hover:bg-zinc-700/60",
            ].join(" ")}
          >
            {sug.word}
          </li>
        );
      })}
    </ul>
  );
}

