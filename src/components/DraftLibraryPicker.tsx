import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Download, ExternalLink, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export interface DraftLibraryEntry {
  id: string;
  sourcePath: string;
  storagePath: string;
  language: "English" | "Hindi";
  category: string;
  topic: string;
  title: string;
  format: string;
}

interface DraftLibraryPickerProps {
  accent?: "purple" | "amber";
  onSelect: (selection: OpenedDraftTemplate | null) => void;
  onPracticeAreaChange?: (category: string) => void;
  onLanguageChange?: (language: DraftLibraryEntry["language"]) => void;
}

export interface OpenedDraftTemplate {
  entry: DraftLibraryEntry;
  signedUrl: string;
  text: string | null;
}

const selectClass = "w-full min-w-0 border border-[#333333] bg-[#101010] px-3 py-2.5 text-sm text-white focus:border-white/60 focus:outline-none";

const wordNamespace = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

async function extractDocxText(buffer: ArrayBuffer) {
  const view = new DataView(buffer);
  let endRecord = -1;
  for (let offset = Math.max(0, view.byteLength - 65_557); offset <= view.byteLength - 22; offset++) {
    if (view.getUint32(offset, true) === 0x06054b50) endRecord = offset;
  }
  if (endRecord < 0) throw new Error("This Word file could not be opened.");

  const entryCount = view.getUint16(endRecord + 10, true);
  let directoryOffset = view.getUint32(endRecord + 16, true);
  let compressed: Uint8Array | null = null;
  let compressionMethod = 0;
  const decoder = new TextDecoder();

  for (let index = 0; index < entryCount; index++) {
    if (view.getUint32(directoryOffset, true) !== 0x02014b50) break;
    compressionMethod = view.getUint16(directoryOffset + 10, true);
    const compressedSize = view.getUint32(directoryOffset + 20, true);
    const nameLength = view.getUint16(directoryOffset + 28, true);
    const extraLength = view.getUint16(directoryOffset + 30, true);
    const commentLength = view.getUint16(directoryOffset + 32, true);
    const localOffset = view.getUint32(directoryOffset + 42, true);
    const name = decoder.decode(new Uint8Array(buffer, directoryOffset + 46, nameLength));
    if (name === "word/document.xml") {
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const bodyStart = localOffset + 30 + localNameLength + localExtraLength;
      compressed = new Uint8Array(buffer, bodyStart, compressedSize);
      break;
    }
    directoryOffset += 46 + nameLength + extraLength + commentLength;
  }
  if (!compressed) throw new Error("The Word document has no readable body.");

  let xmlText: string;
  if (compressionMethod === 0) xmlText = decoder.decode(compressed);
  else if (compressionMethod === 8 && typeof DecompressionStream !== "undefined") {
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw" as CompressionFormat));
    xmlText = await new Response(stream).text();
  } else throw new Error("This browser cannot unpack the selected Word file.");

  const xml = new DOMParser().parseFromString(xmlText, "application/xml");
  const paragraphs = Array.from(xml.getElementsByTagNameNS(wordNamespace, "p"));
  const text = paragraphs.map((paragraph) => paragraph.textContent || "").join("\n").trim();
  if (!text) throw new Error("This Word document appears to be empty.");
  return text;
}

function extractRtfText(buffer: ArrayBuffer) {
  const source = new TextDecoder("windows-1252").decode(buffer);
  const cp1252 = new TextDecoder("windows-1252");
  return source
    .replace(/\\'[0-9a-f]{2}/gi, (escape) => cp1252.decode(Uint8Array.of(parseInt(escape.slice(2), 16))))
    .replace(/\\u(-?\d+)\??/g, (_match, code: string) => String.fromCharCode((Number(code) + 65_536) % 65_536))
    .replace(/\\(?:par|line)\b ?/gi, "\n")
    .replace(/\\tab\b ?/gi, "\t")
    .replace(/\\[{}\\]/g, (escaped) => escaped.slice(1))
    .replace(/\\[a-zA-Z]+-?\d* ?/g, "")
    .replace(/[{}]/g, "")
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function DraftLibraryPicker({ accent = "amber", onSelect, onPracticeAreaChange, onLanguageChange }: DraftLibraryPickerProps) {
  const [entries, setEntries] = useState<DraftLibraryEntry[]>([]);
  const [language, setLanguage] = useState<DraftLibraryEntry["language"]>("English");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [openingId, setOpeningId] = useState("");
  const [openError, setOpenError] = useState("");
  const openRequest = useRef(0);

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
    openRequest.current += 1;
    setSelectedId("");
    setOpeningId("");
    setOpenError("");
    onSelect(null);
  }

  async function openTemplate(entry: DraftLibraryEntry) {
    const requestId = ++openRequest.current;
    setSelectedId(entry.id);
    setOpeningId(entry.id);
    setOpenError("");
    onSelect(null);
    try {
      if (!entry.storagePath) throw new Error("This catalog entry has no storage location yet. Rebuild the catalog and upload the source files.");
      const { data, error } = await supabase.storage.from("legal-draft-library").createSignedUrl(entry.storagePath, 3600);
      if (error || !data?.signedUrl) throw new Error(error?.message || "Could not open the source file.");
      let text: string | null = null;
      if (entry.format === "DOCX" || entry.format === "RTF") {
        const response = await fetch(data.signedUrl);
        if (!response.ok) throw new Error("The source document could not be downloaded for preview.");
        const body = await response.arrayBuffer();
        text = entry.format === "DOCX" ? await extractDocxText(body) : extractRtfText(body);
      }
      if (requestId !== openRequest.current) return;
      onSelect({ entry, signedUrl: data.signedUrl, text });
    } catch (error) {
      if (requestId !== openRequest.current) return;
      setSelectedId("");
      const message = error instanceof Error ? error.message : "The source document could not be opened.";
      setOpenError(/not found|object not found|bucket.*not found/i.test(message)
        ? "This source file has not been uploaded to private storage yet. The title index alone cannot open its contents."
        : /row-level|permission|policy|unauthorized/i.test(message)
          ? "Private storage access is not set up yet. Apply the draft library storage policy before opening files."
          : message);
    } finally {
      if (requestId === openRequest.current) setOpeningId("");
    }
  }

  function chooseLanguage(nextLanguage: DraftLibraryEntry["language"]) {
    setLanguage(nextLanguage);
    setCategory("");
    setTopic("");
    setQuery("");
    resetSelection();
    onPracticeAreaChange?.("");
    onLanguageChange?.(nextLanguage);
  }

  return (
    <section className="space-y-4 border border-[#333333] bg-[#111111]/90 p-4 sm:p-5" aria-labelledby="draft-library-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <BookOpen className={`mt-0.5 h-4 w-4 shrink-0 ${accent === "purple" ? "text-purple-300" : "text-amber-300"}`} />
          <div>
            <h3 id="draft-library-heading" className="text-sm font-semibold text-white">Draft Library</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#999999]">Choose a title to open its complete source file in the preview.</p>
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
          <select aria-label="Draft practice area" value={category} onChange={(event) => { setCategory(event.target.value); setTopic(""); resetSelection(); onPracticeAreaChange?.(event.target.value); }} className={selectClass}>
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
            onClick={() => void openTemplate(entry)}
            disabled={Boolean(openingId)}
            aria-pressed={selectedId === entry.id}
            className={`flex w-full min-w-0 items-start justify-between gap-3 px-3 py-2.5 text-left transition-colors ${selectedId === entry.id ? "bg-white/10 text-white" : "text-[#C8C8C8] hover:bg-white/5 hover:text-white"}`}
          >
            <span className="min-w-0">
              <span className="block break-words text-xs leading-relaxed">{openingId === entry.id ? "Opening full source…" : entry.title}</span>
              <span className="mt-1 block break-words text-[0.65rem] text-[#777777]">{entry.category} · {entry.topic}</span>
            </span>
            <span className="shrink-0 border border-[#383838] px-1.5 py-0.5 text-[0.6rem] text-[#888888]">{entry.format}</span>
          </button>
        ))}
        {!loading && results.length === 80 ? <p className="px-3 py-2 text-[0.65rem] text-[#777777]">Showing the first 80 matches. Add a category or search term to narrow the list.</p> : null}
      </div>

      {selected ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-white/40 bg-white/[0.03] px-3 py-2 text-xs text-[#BBBBBB]">
          <span className="min-w-0 break-words">Opened full source: <span className="text-white">{selected.title}</span> <span className="text-[#777777]">({selected.language} · {selected.topic})</span></span>
          <a href={selected.signedUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-white underline underline-offset-2"><ExternalLink className="h-3 w-3" />Open file</a>
          <a href={selected.signedUrl} download className="inline-flex shrink-0 items-center gap-1 text-white underline underline-offset-2"><Download className="h-3 w-3" />Download</a>
        </div>
      ) : (
        <p className="text-[0.68rem] leading-relaxed text-[#777777]">Select a title to open the original document. Contents are served from authenticated private storage.</p>
      )}
      {openError ? <p role="alert" className="border border-rose-900/70 bg-rose-950/20 p-3 text-xs leading-relaxed text-rose-200">{openError}</p> : null}
    </section>
  );
}
