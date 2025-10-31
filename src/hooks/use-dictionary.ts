import { useState } from "react";
import { isDictError, type DictApiResponse, type Entry } from "../types/dic.model";

export default function useDictionary() {
  const [result, setResult] = useState<Entry | null>(null);
  const [error, setError]   = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function searchWord(q: string, opts?: { onBefore?: () => void }) {
    const word = q.trim().toLowerCase();
    if (!word) return;

    opts?.onBefore?.(); 

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        "https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word)
      );
      const data: DictApiResponse = await res.json();
      if (isDictError(data)) {
        setError(`${data.title}: ${data.message}`);
        return;
      }
      setResult(data[0] as Entry);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return { result, error, loading, searchWord, setResult };
}
