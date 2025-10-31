import { useEffect, useRef, useState } from "react";
import type { Suggestion } from "../types/dic.model";

export default function useSuggestions(opts?: { minLen?: number; debounceMs?: number }) {
  const minLen = opts?.minLen ?? 2;
  const debounceMs = opts?.debounceMs ?? 250;

  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [suppressed, setSuppressed] = useState(false);
  const debounceRef = useRef<number | null>(null);

  async function fetchSuggestions(q: string) {
    if (suppressed || q.length < minLen) {
      setSuggestions([]);
      setOpen(false);
      setActiveIdx(-1);
      return;
    }
    try {
      const res = await fetch(
        "https://api.datamuse.com/sug?s=" + encodeURIComponent(q) + "&max=8"
      );
      const data: Suggestion[] = await res.json();
      setSuggestions(data);
      setOpen(data.length > 0);
      setActiveIdx(data.length > 0 ? 0 : -1);
    } catch {
      setSuggestions([]);
      setOpen(false);
      setActiveIdx(-1);
    }
  }

  function scheduleFetch(q: string) {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => fetchSuggestions(q), debounceMs);
  }

  useEffect(() => () => { if (debounceRef.current) window.clearTimeout(debounceRef.current); }, []);

  function nextIdx() {
    setActiveIdx((i) => (suggestions.length ? (i + 1) % suggestions.length : -1));
  }
  
  function prevIdx() {
    setActiveIdx((i) => (suggestions.length ? (i - 1 + suggestions.length) % suggestions.length : -1));
  }

  return {
    suggestions, open, setOpen, activeIdx, setActiveIdx,
    suppressed, setSuppressed,
    scheduleFetch,
    nextIdx, prevIdx,
    reset() {
      setSuggestions([]); setOpen(false); setActiveIdx(-1);
    }
  };
}
