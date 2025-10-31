import type { Meaning } from "../types/dic.model";

function uniq(items: string[] = []): string[] {
  return [...new Set(items)];
}

export default function Content({
  partOfSpeech,
  definitions,
  synonyms,
  antonyms,
}: Meaning) {
  const synonymsFromDefs = definitions?.flatMap((d) => d.synonyms ?? []) ?? [];
  const antonymsFromDefs = definitions?.flatMap((d) => d.antonyms ?? []) ?? [];

  const allSynonyms = uniq([...(synonyms ?? []), ...synonymsFromDefs]);
  const allAntonyms = uniq([...(antonyms ?? []), ...antonymsFromDefs]);

  const hasDefinitions = definitions && definitions.length > 0;

  return (
    <section className="my-6 text-slate-800 dark:text-slate-200 transition-colors">
      <div className="flex items-center text-lg font-bold font-serif text-slate-900 dark:text-white">
        <p className="shrink-0 capitalize">{partOfSpeech}</p>
        <span className="ml-4 h-px flex-1 bg-slate-300 dark:bg-slate-700 rounded" />
      </div>

      {hasDefinitions ? (
        <>
          <p className="mt-4 font-semibold text-slate-900 dark:text-white">
            Meaning
          </p>
          <ul className="list-disc pl-6 pr-2 mt-2 space-y-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 marker:text-slate-500 dark:marker:text-slate-400">
            {definitions!.map((def, idx) => (
              <li key={idx}>
                {def.definition}
                {def.example && (
                  <p className="mt-1 text-sm italic text-slate-600 dark:text-slate-400">
                    “{def.example}”
                  </p>
                )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
          No definitions available.
        </p>
      )}

      {allSynonyms.length > 0 && (
        <div className="mt-5 text-sm">
          <span className="font-semibold">Synonyms:</span>{" "}
          {allSynonyms.map((s, i) => (
            <span
              key={i}
              className="inline-block mx-1 my-1 rounded-lg px-2.5 py-0.5
                         bg-sky-100 text-sky-800 hover:bg-sky-200
                         dark:bg-sky-900/40 dark:text-sky-300 dark:hover:bg-sky-800/60
                         transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      )}

      {allAntonyms.length > 0 && (
        <div className="mt-3 text-sm">
          <span className="font-semibold">Antonyms:</span>{" "}
          {allAntonyms.map((a, i) => (
            <span
              key={i}
              className="inline-block mx-1 my-1 rounded-lg px-2.5 py-0.5
                         bg-rose-100 text-rose-800 hover:bg-rose-200
                         dark:bg-rose-900/40 dark:text-rose-300 dark:hover:bg-rose-800/60
                         transition-colors"
            >
              {a}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

