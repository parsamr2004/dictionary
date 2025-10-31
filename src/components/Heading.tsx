import { useRef } from "react";
import type { HeadingData } from "../types/dic.model";

const Heading = ({ audioUrl, word, phonetic }: HeadingData) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const hasAudio = Boolean(audioUrl && audioUrl.trim().length);

  const playAudio = () => {
    if (!hasAudio || !audioRef.current) return;
    audioRef.current.play().catch(() => {});
  };

  return (
    <div className="flex items-start justify-between my-5">
      <h3 className="font-serif font-bold text-3xl text-zinc-900 dark:text-zinc-100 capitalize">
        {word}
        {phonetic ? (
          <span className="block font-normal text-sm text-indigo-600 dark:text-indigo-400">
            {phonetic}
          </span>
        ) : null}
      </h3>

      <button
        type="button"
        onClick={playAudio}
        disabled={!hasAudio}
        aria-label={hasAudio ? "Play pronunciation" : "No audio available"}
        title={hasAudio ? "Play" : "No audio"}
        className={[
          "group inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
          "ring-1 ring-inset transition",
          "bg-indigo-100 ring-indigo-200 hover:bg-indigo-200 hover:ring-indigo-300",
          "dark:bg-indigo-900/40 dark:ring-indigo-800/60 dark:hover:bg-indigo-800/60",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70",
          "disabled:cursor-not-allowed disabled:opacity-50",
        ].join(" ")}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="26"
          height="26"
          viewBox="0 0 256 256"
          className="transition-transform group-active:scale-95"
        >
          <path
            d="M59 61.922c0-9.768 13.016-15.432 22.352-11.615 10.695 7.017 101.643 58.238 109.869 65.076 8.226 6.838 10.585 17.695-.559 25.77-11.143 8.074-99.712 60.203-109.31 64.73-9.6 4.526-21.952-1.632-22.352-13.088-.4-11.456 0-121.106 0-130.873zm13.437 8.48c0 2.494-.076 112.852-.216 115.122-.23 3.723 3 7.464 7.5 5.245 4.5-2.22 97.522-57.704 101.216-59.141 3.695-1.438 3.45-5.1 0-7.388C177.488 121.952 82.77 67.76 80 65.38c-2.77-2.381-7.563 1.193-7.563 5.023z"
            className="fill-current text-indigo-700 dark:text-indigo-300"
          />
        </svg>
      </button>

      {hasAudio && (
        <audio ref={audioRef} src={audioUrl!} preload="none" className="hidden" />
      )}
    </div>
  );
};

export default Heading;
