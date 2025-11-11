type Props = {
  video: { id: string; title: string; embedUrl: string } | null;
};

function toYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");

    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      return `https://www.youtube.com/embed/${id}`;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }

    if (url.includes("/embed/")) return url;

    return null;
  } catch {
    return null;
  }
}

export default function VideoSection({ video }: Props) {
  if (!video) return null;

  let src = video.embedUrl;

  const yt = toYouTubeEmbed(video.embedUrl);
  if (yt) {
    const u = new URL(yt);
    u.searchParams.set("autoplay", "0");
    u.searchParams.set("controls", "1");
    u.searchParams.set("rel", "0");
    u.searchParams.set("modestbranding", "1");
    src = u.toString();
  } else {
    src =
      video.embedUrl +
      (video.embedUrl.includes("?") ? "&" : "?") +
      "autoplay=0";
  }

  return (
    <section className="my-8 text-zinc-800 dark:text-zinc-200 transition-colors">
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
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  );
}

