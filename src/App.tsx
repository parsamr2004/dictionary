import { useMemo, useRef, useState } from "react";
import Heading from "./components/Heading";
import Content from "./components/Content";
import SearchBar from "./components/SearchBar";
import SuggestionsList from "./components/SuggestionsList";
import VideoSection from "./components/VideoSection";

import type { HeadingData, Meaning } from "./types/dic.model";
import useDictionary from "./hooks/use-dictionary";
import useVideo from "./hooks/use-video";
import useSuggestions from "./hooks/use-suggestions";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function App() {
  const [word, setWord] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  // hooks
  const { result, error, loading, searchWord } = useDictionary();
  const { video, loadingVideo, fetchVideo, resetVideo } = useVideo();
  const {
    suggestions,
    open,
    setOpen,
    activeIdx,
    setActiveIdx,
    suppressed,
    setSuppressed,
    scheduleFetch,
    nextIdx,
    prevIdx,
    reset,
  } = useSuggestions({ minLen: 2, debounceMs: 250 });

  function onChangeInput(v: string) {
    setWord(v);
    setSuppressed(false);
    scheduleFetch(v.trim().toLowerCase());
  }

  const onKeyNav: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setOpen(false);
      setSuppressed(true);
    } else if (e.key === "ArrowDown" && open) {
      e.preventDefault();
      nextIdx();
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      prevIdx();
    } else if (e.key === "Escape" && open) {
      setOpen(false);
    }
  };

  function onFocusSuggestions() {
    if (!suppressed && suggestions.length) setOpen(true);
  }

  function pickSuggestion(s: string) {
    setWord(s);
    setOpen(false);
    inputRef.current?.focus?.();
  }

  async function onSearch() {
    await searchWord(word, {
      onBefore: () => {
        resetVideo();
        setOpen(false);
        setSuppressed(true);
        reset();
      },
    });
  }

  const heading: HeadingData = useMemo(
    () => ({
      audioUrl:
        result?.phonetics?.map((p) => p.audio?.trim()).find((a) => a) ||
        undefined,
      word: result?.word,
      phonetic:
        result?.phonetic ?? result?.phonetics?.find((p) => p.text)?.text,
    }),
    [result]
  );

  const meanings: Meaning[] = result?.meanings ?? [];

  return (
    <div
      className="min-h-screen w-full flex flex-col px-5 md:px-10 
                 bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 
                 transition-colors duration-300"
    >
      <nav className="my-4 h-14 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <h3 className="text-2xl font-bold tracking-tight text-sky-700 dark:text-sky-400">
          Parsa_Dictionary
        </h3>
        <ThemeSwitcher />
      </nav>

      <div className="relative">
        <SearchBar
          value={word}
          onChange={onChangeInput}
          onSearch={onSearch}
          onKeyNav={onKeyNav}
          onFocusSuggestions={onFocusSuggestions}
        />
        <SuggestionsList
          open={open}
          suggestions={suggestions}
          activeIdx={activeIdx}
          onHover={setActiveIdx}
          onPick={pickSuggestion}
        />
      </div>

      {error && (
        <p
          className="mt-3 text-sm text-rose-600 dark:text-rose-400"
          role="alert"
        >
          {error}
        </p>
      )}
      {loading && (
        <p
          className="mt-3 text-sm text-slate-600 dark:text-slate-400"
          aria-live="polite"
        >
          Loading…
        </p>
      )}

      {meanings.length > 0 && (
        <>
          <Heading {...heading} />
          {meanings.map((m, i) => (
            <Content {...m} key={`${m.partOfSpeech}-${i}`} />
          ))}
        </>
      )}

      {!loading && !error && meanings.length === 0 && word.trim() && (
        <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
          No definitions found for “{word.trim()}”.
        </p>
      )}

      <div className="flex justify-start my-6">
        <button
          onClick={() => fetchVideo(word)}
          disabled={!word.trim() || loadingVideo}
          className={[
            "inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium",
            "bg-sky-600 text-white hover:bg-sky-700",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70",
            "transition-colors cursor-pointer",
          ].join(" ")}
        >
          {loadingVideo ? "Loading video…" : "🎬 Show related video"}
        </button>
      </div>

      <VideoSection video={video} />
    </div>
  );
}
