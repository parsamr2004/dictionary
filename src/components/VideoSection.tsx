type Props = {
  video: { id: string; title: string; embedUrl: string } | null;
};

export default function VideoSection({ video }: Props) {
  if (!video) return null;
  
  let src = video.embedUrl;
  try {
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://www.dailymotion.com";
    const u = new URL(video.embedUrl, base);
    u.searchParams.set("autoplay", "0");
    u.searchParams.set("controls", "1");
    src = u.toString();
  } catch {
    src =
      video.embedUrl +
      (video.embedUrl.includes("?") ? "&" : "?") +
      "autoplay=0";
  }

  return (
    <section className="mt-8 text-zinc-800 dark:text-zinc-200 transition-colors">
      <h4 className="text-lg font-semibold mb-3">{video.title}</h4>

      <div
        className={[
          "rounded-xl overflow-hidden aspect-video",
          "shadow-sm ring-1 ring-zinc-200/80 dark:ring-zinc-700/70",
          "hover:ring-indigo-300 dark:hover:ring-indigo-700 transition",
        ].join(" ")}
      >
        <iframe
          src={src}
          title={video.title}
          className="w-full h-full"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}

