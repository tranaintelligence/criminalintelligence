import { useEffect, useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";

export interface DraftLibraryEntry {
  id: string;
  language: "English" | "Hindi";
  category: string;
  topic: string;
  title: string;
  format: string;
}

interface DraftLibraryPickerProps {
  accent?: "purple" | "amber";
  onSelect: (entry: DraftLibraryEntry | null) => void;
}

const selectClass = "w-full min-w-0 border border-[#333333] bg-[#101010] px-3 py-2.5 text-sm text-white focus:border-white/60 focus:outline-none";

export function DraftLibraryPicker({ accent = "amber", onSelect }: DraftLibraryPickerProps) {
  const [entries, setEntries] = useState<DraftLibraryEntry[]>([]);
  const [language, setLanguage] = useState<DraftLibraryEntry["language"]>("English");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/draft-library/catalog.json")
      .then((response) => {
        if (!response.ok) throw new Error("Catalog request failed");
        return response.json() as Promise<{ entries: DraftLibraryEntry[] }>;
      })
      .then((data) => {
        if (active) setEntries(data.entries || []);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const languageEntries = useMemo(() => entries.filter((entry) => entry.language === language), [entries, language]);
  const categories = useMemo(() => [...new Set(languageEntries.map((entry) => entry.category))].sort((a, b) => a.localeCompare(b)), [languageEntries]);
  const topics = useMemo(() => [...new Set(languageEntries.filter((entry) => !category || entry.category === category).map((entry) => entry.topic))].sort((a, b) => a.localeCompare(b)), [languageEntries, category]);
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return languageEntries
      .filter((entry) => (!category || entry.category === category) && (!topic || entry.topic === topic))
      .filter((entry) => !normalizedQuery || `${entry.title} ${entry.topic} ${entry.category}`.toLocaleLowerCase().includes(normalizedQuery))
      .slice(0, 80);
  }, [languageEntries, category, topic, query]);
  const selected = entries.find((entry) => entry.id === selectedId) || null;
  const accentColor = accent === "purple" ? "text-purple-300 border-purple-400/40" : "text-amber-300 border-amber-400/40";

  function resetSelection() {
    setSelectedId("");
    onSelect(null);
  }

  function chooseLanguage(nextLanguage: DraftLibraryEntry["language"]) {
    setLanguage(nextLanguage);
    setCategory("");
    setTopic("");
    setQuery("");
    resetSelection();
  }

  return (
    <section className="space-y-4 border border-[#333333] bg-[#111111]/90 p-4 sm:p-5" aria-labelledby="draft-library-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <BookOpen className={`mt-0.5 h-4 w-4 shrink-0 ${accent === "purple" ? "text-purple-300" : "text-amber-300"}`} />
          <div>
            <h3 id="draft-library-heading" className="text-sm font-semibold text-white">Draft Library</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#999999]">Browse source titles by language, practice area, and topic. Selecting one adds a title reference to your draft.</p>
          </div>
        </div>
        <span className={`border px-2 py-1 text-[0.65rem] uppercase tracking-wider ${accentColor}`}>
          {loading ? "Loading" : `${languageEntries.length.toLocaleString()} ${language} titles`}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-[#888888]">Language</span>
          <select aria-label="Draft language" value={language} onChange={(event) => chooseLanguage(event.target.value as DraftLibraryEntry["language"])} className={selectClass}>
            <option value="English">English</option>
            <option value="Hindi">हिन्दी (Hindi)</option>
          </select>
        </label>
        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-[#888888]">Practice Area</span>
          <select aria-label="Draft practice area" value={category} onChange={(event) => { setCategory(event.target.value); setTopic(""); resetSelection(); }} className={selectClass}>
            <option value="">All practice areas</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-[#888888]">Topic</span>
          <select aria-label="Draft topic" value={topic} onChange={(event) => { setTopic(event.target.value); resetSelection(); }} className={selectClass}>
            <option value="">All topics</option>
            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
        <input value={query} onChange={(event) => { setQuery(event.target.value); resetSelection(); }} placeholder="Search draft titles or topics" className="w-full border border-[#333333] bg-[#101010] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[#666666] focus:border-white/60 focus:outline-none" />
      </label>

      <div className="max-h-56 space-y-1 overflow-y-auto border border-[#292929] bg-[#0B0B0B] p-1" aria-label="Draft source titles">
        {loading ? <p className="p-3 text-xs text-[#888888]">Loading the draft index…</p> : null}
        {loadError ? <p className="p-3 text-xs text-rose-300">The draft index could not be loaded. Refresh and try again.</p> : null}
        {!loading && !loadError && results.length === 0 ? <p className="p-3 text-xs text-[#888888]">No titles match these filters.</p> : null}
        {results.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => { setSelectedId(entry.id); onSelect(entry); }}
            aria-pressed={selectedId === entry.id}
            className={`flex w-full min-w-0 items-start justify-between gap-3 px-3 py-2.5 text-left transition-colors ${selectedId === entry.id ? "bg-white/10 text-white" : "text-[#C8C8C8] hover:bg-white/5 hover:text-white"}`}
          >
            <span className="min-w-0">
              <span className="block break-words text-xs leading-relaxed">{entry.title}</span>
              <span className="mt-1 block break-words text-[0.65rem] text-[#777777]">{entry.category} · {entry.topic}</span>
            </span>
            <span className="shrink-0 border border-[#383838] px-1.5 py-0.5 text-[0.6rem] text-[#888888]">{entry.format}</span>
          </button>
        ))}
        {!loading && results.length === 80 ? <p className="px-3 py-2 text-[0.65rem] text-[#777777]">Showing the first 80 matches. Add a category or search term to narrow the list.</p> : null}
      </div>

      {selected ? (
          <p className="break-words border-l-2 border-white/40 bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-[#BBBBBB]">
          Selected title reference: <span className="text-white">{selected.title}</span> <span className="text-[#777777]">({selected.language} · {selected.topic} · {selected.format}). The original file text is not loaded.</span>
        </p>
      ) : (
        <p className="text-[0.68rem] leading-relaxed text-[#777777]">This index contains titles and categories only. The original Word, RTF, and PDF files remain in the supplied Desktop folders.</p>
      )}
    </section>
  );
}
