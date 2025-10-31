// hooks/useVideo.ts
import { useState } from "react";
import type { VideoData } from "../types/video.model";

export default function useVideo() {
  const [video, setVideo] = useState<VideoData | null>(null);
  const [loadingVideo, setLoadingVideo] = useState(false);

  async function fetchVideo(raw: string) {
    const q = raw.trim();
    if (!q) return;

    setLoadingVideo(true);
    try {
      const url =
        "https://api.dailymotion.com/videos?" +
        new URLSearchParams({
          search: q + " pronunciation",
          fields: "id,title,thumbnail_url,embed_url",
          limit: "1",
        });

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch video");

      const data = await res.json();
      const item = data?.list?.[0];

      setVideo(
        item
          ? { id: item.id, title: item.title, embedUrl: item.embed_url }
          : null
      );
    } catch (e) {
      console.error("Video fetch error:", e);
      setVideo(null);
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
