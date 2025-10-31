export interface DMVideo {
  id: string;
  title: string;
  thumbnail_url: string;
  embed_url: string;
}

export interface DMVideoPanelProps {
  videoId: string | null;
  title?: string;
  query: string;
}

export interface VideoData {
  id: string;
  title: string;
  embedUrl: string;
} 

export async function fetchDailymotionFirst(
  query: string
): Promise<DMVideo | null> {
  const q = query.trim();
  if (!q) return null;

  const url =
    "https://api.dailymotion.com/videos" +
    `?search=${encodeURIComponent(q)}` +
    "&fields=id,title,thumbnail_url,embed_url&limit=1";

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const item = data?.list?.[0];
    if (!item?.id) return null;
    return item;
  } catch {
    return null;
  }
}
