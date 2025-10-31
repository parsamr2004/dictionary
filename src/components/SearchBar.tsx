// components/SearchBar.tsx
import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
  onKeyNav: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocusSuggestions: () => void;
};

export default function SearchBar({
  value,
  onChange,
  onSearch,
  onKeyNav,
  onFocusSuggestions,
}: Props) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyNav}
        onFocus={onFocusSuggestions}
        placeholder="Type an English word…"
        aria-label="Search word"
        autoComplete="off"
        className={[
          "w-full rounded-lg px-4 py-3 pr-12 text-[15px] transition-colors",
          "bg-zinc-100 text-zinc-900 shadow-sm placeholder:text-zinc-400",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500/70",
          "dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500",
          "dark:focus:ring-indigo-400/70",
        ].join(" ")}
      />

      <button
        onClick={onSearch}
        aria-label="Search"
        type="button"
        className={[
          "absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md transition-colors",
          "text-zinc-700 hover:bg-zinc-200 active:scale-95",
          "dark:text-zinc-300 dark:hover:bg-zinc-700/70",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 cursor-pointer",
        ].join(" ")}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M20.3536 19.6464L15.3536 14.6464" />
        </svg>
      </button>
    </div>
  );
}

