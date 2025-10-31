import type { DMVideoPanelProps } from "../types/video.model";

export default function DMVideoPanel({
  videoId,
  title,
  query,
}: DMVideoPanelProps) {
  if (!videoId) {
    return (
      <section className="mt-8 text-zinc-800 dark:text-zinc-200">
        <h4 className="text-lg font-semibold mb-2">Related videos</h4>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No video found for “{query}”.
        </p>
      </section>
    );
  }

  const src = `https://www.dailymotion.com/embed/video/${videoId}?autoplay=0&controls=1`;

  return (
    <section className="mt-8 text-zinc-800 dark:text-zinc-200">
      <h4 className="text-lg font-semibold mb-3">Related videos</h4>

      <div
        className={[
          "w-full overflow-hidden rounded-xl shadow-sm ring-1 ring-zinc-200",
          "dark:ring-zinc-700/70 dark:shadow-md transition",
          "hover:ring-indigo-300 dark:hover:ring-indigo-700",
        ].join(" ")}
        style={{ aspectRatio: "16 / 9" }}
      >
        <iframe
          title={title ?? `Video for ${query}`}
          src={src}
          className="w-full h-full"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      
      {title && (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          {title}
        </p>
      )}
    </section>
  );
}
