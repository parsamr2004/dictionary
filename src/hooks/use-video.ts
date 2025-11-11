// hooks/useVideo.ts
import { useState } from "react";
import type { VideoData } from "../types/video.model";

type DmItem = {
  id?: string;
  title?: string;
  thumbnail_url?: string;
  embed_url?: string;
  url?: string;
};

export default function useVideo() {
  const [video, setVideo] = useState<VideoData | null>(null);
  const [loadingVideo, setLoadingVideo] = useState(false);

  async function fetchVideo(raw: string) {
    const q = raw?.toString().trim();
    if (!q) return;

    setLoadingVideo(true);
    try {
      const params = new URLSearchParams({
        search: q + " pronunciation",
        fields: "id,title,thumbnail_url,embed_url,url",
        limit: "1",
      });

      const url = `https://api.dailymotion.com/videos?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("DM error");
      }

      const data = await res.json().catch(() => null);
      const item: DmItem | undefined = data?.list?.[0];

      if (item && item.id) {
        const embedUrl =
          item.embed_url ||
          `https://www.dailymotion.com/embed/video/${encodeURIComponent(item.id)}`;

        setVideo({
          id: item.id,
          title: item.title ?? "Untitled video",
          embedUrl,
        });
        return;
      }

      setVideo({
        id: "yt-search",
        title: `YouTube results for: ${q}`,
        embedUrl: `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
          q + " pronunciation"
        )}`,
      });
    } catch (e) {
      console.error("Video fetch error:", e);

      setVideo({
        id: "yt-search",
        title: `YouTube results for: ${q}`,
        embedUrl: `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
          q + " pronunciation"
        )}`,
      });
    } finally {
      setLoadingVideo(false);
    }
  }

  function resetVideo() {
    setVideo(null);
    setLoadingVideo(false);
  }

  return { video, loadingVideo, fetchVideo, resetVideo };
}

