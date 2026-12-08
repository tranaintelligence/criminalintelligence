import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExternalLink, FileSearch, LoaderCircle, Search, ShieldAlert, Scale, BookOpen } from "lucide-react";
import { authFetch, useTranaCredential } from "@/lib/trana-auth";
import { API_URL } from "@/lib/trana-backend";

export const Route = createFileRoute("/_authenticated/lawyer/research")({
  head: () => ({
    meta: [
      { title: "Case Research — TRANA Lawyers" },
      { name: "description", content: "Search curated Indian case summaries by legal principle, citation, or field." },
      { property: "og:title", content: "Case Research — TRANA Lawyers" },
    ],
  }),
  component: LawyerResearchPage,
});

type CaseResult = {
  case_name: string;
  citation: string;
  date?: string;
  bench?: string;
  summary?: string;
  legal_significance?: string;
  linked_sections?: string[];
  source_label?: string;
  source_url?: string;
  domain_id: string;
  domain_title: string;
  relevance_score: number;
};
type Domain = { id: string; title: string };
type Treatment = { status_label: string; treatment_case: string; treatment_citation: string; court: string; date: string; bench: string; scope: string; pinpoint: string; source_label: string; source_url: string };
type TreatmentResponse = { status: string; message: string; matches: Array<{ case_name: string; citations: string[]; treatments: Treatment[] }> };

function LawyerResearchPage() {
  const { credential } = useTranaCredential();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [domains, setDomains] = useState<Domain[]>([]);
  const [results, setResults] = useState<CaseResult[]>([]);
  const [resultCount, setResultCount] = useState(0);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [precedentQuery, setPrecedentQuery] = useState("");
  const [treatment, setTreatment] = useState<TreatmentResponse | null>(null);
  const [treatmentError, setTreatmentError] = useState("");
  const [treatmentLoading, setTreatmentLoading] = useState(false);

  useEffect(() => {
    if (!credential) return;
    let active = true;
    authFetch(`${API_URL}/api/study/domains`, credential)
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load legal fields.");
        return response.json();
      })
      .then((data) => { if (active) setDomains(data.domains || []); })
      .catch(() => { if (active) setDomains([]); });
    return () => { active = false; };
  }, [credential]);

  async function searchCases(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const params = new URLSearchParams({ q: query.trim(), limit: "30" });
      if (domain !== "all") params.set("domain", domain);
      const response = await authFetch(`${API_URL}/api/research/cases/search?${params}`, credential);
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Case search could not be completed.");
      setResults(data.results || []);
      setResultCount(data.total || 0);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Case search could not be completed.");
      setResults([]);
      setResultCount(0);
    } finally { setLoading(false); }
  }

  async function checkTreatment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTreatmentLoading(true);
    setTreatmentError("");
    setTreatment(null);
    try {
      const response = await authFetch(`${API_URL}/api/research/precedent-treatment?q=${encodeURIComponent(precedentQuery.trim())}`, credential);
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not check precedent treatment.");
      setTreatment(data as TreatmentResponse);
    } catch (cause) {
      setTreatmentError(cause instanceof Error ? cause.message : "Could not check precedent treatment.");
    } finally { setTreatmentLoading(false); }
  }

  return (
    <div className="relative mx-auto max-w-5xl space-y-7">
      <header className="relative border-b border-[#292929] pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-medium text-white md:text-4xl">Case Research</h1>
          <span className="border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-emerald-200">Available</span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#c4c4c4]">
          Search curated Study Centre cases by topic, principle, section, citation, or field. Concept aliases help surface related summaries across the current collection.
        </p>
      </header>

      <section className="space-y-5 border border-[#3a342a] bg-[#111]/90 p-5 md:p-7" aria-labelledby="case-search-title">
        <div className="flex items-start gap-3">
          <FileSearch className="mt-1 h-5 w-5 shrink-0 text-amber-200" />
          <div>
            <h2 id="case-search-title" className="font-display text-xl text-white md:text-2xl">Semantic case law intelligence</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#b8b8b8]">Search currently ranks the curated case summaries by case-name, citation, provision, topic and significance matches. Try “privacy”, “anticipatory bail”, “natural justice”, or “electronic evidence”.</p>
          </div>
        </div>
        <form onSubmit={searchCases} className="grid gap-3 md:grid-cols-[1fr_15rem_auto]">
          <label className="relative block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} required minLength={2} maxLength={200} type="search" placeholder="Describe the legal issue or enter a case / citation" className="w-full border border-[#454545] bg-[#090909] py-3 pl-10 pr-3 text-sm text-white outline-none placeholder:text-[#999] focus:border-amber-200/80" />
          </label>
          <select value={domain} onChange={(event) => setDomain(event.target.value)} aria-label="Filter by legal field" className="border border-[#454545] bg-[#090909] px-3 py-3 text-sm text-white outline-none focus:border-amber-200/80">
            <option value="all">All legal fields</option>
            {domains.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <button type="submit" disabled={loading || !credential} className="inline-flex items-center justify-center gap-2 bg-amber-100 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#19150f] disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}{loading ? "Searching" : "Search cases"}
          </button>
        </form>
        {!credential && <p className="text-xs text-amber-100">Sign in to use case research.</p>}
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        {searched && !loading && !error && <p className="border-t border-[#343434] pt-4 text-xs text-[#bbb]">{resultCount} matching case {resultCount === 1 ? "summary" : "summaries"} in this curated collection{resultCount > results.length ? ` · showing top ${results.length}` : ""}</p>}
        {searched && !loading && !error && results.length === 0 && <p className="border border-dashed border-[#454545] p-6 text-center text-sm text-[#bbb]">No curated case summaries matched. Try a shorter topic or another legal field.</p>}
        <div className="space-y-3">
          {results.map((item) => <article key={`${item.case_name}-${item.citation}-${item.domain_id}`} className="border border-[#373737] bg-[#0b0b0b]/95 p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h3 className="font-display text-lg text-white">{item.case_name}</h3><p className="mt-1 text-xs text-amber-100">{item.citation}{item.date ? ` · ${item.date}` : ""}</p></div>
              <span className="border border-[#454545] bg-[#171717] px-2.5 py-1 text-[0.65rem] uppercase tracking-wider text-[#ddd]">{item.domain_title}</span>
            </div>
            {item.bench && <p className="mt-3 flex items-center gap-2 text-xs text-[#bbb]"><Scale className="h-3.5 w-3.5" />{item.bench}</p>}
            {item.summary && <p className="mt-3 text-sm leading-relaxed text-[#e0e0e0]">{item.summary}</p>}
            {item.legal_significance && <p className="mt-3 border-l-2 border-amber-300/70 pl-3 text-sm leading-relaxed text-[#ccc]"><span className="text-amber-100">Principle: </span>{item.legal_significance}</p>}
            {!!item.linked_sections?.length && <p className="mt-3 flex items-start gap-2 text-xs text-[#bbb]"><BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span>{item.linked_sections.join(" · ")}</span></p>}
            <div className="mt-4 border-t border-[#303030] pt-3">
              {item.source_url ? <a href={item.source_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-amber-100 underline underline-offset-4">{item.source_label || "Open case source"}<ExternalLink className="h-3 w-3" /></a> : <span className="text-xs text-[#aaa]">Source link is not available for this summary.</span>}
              <p className="mt-2 text-[0.7rem] leading-relaxed text-[#aaa]">Study Centre summary · verify the full judgment and subsequent treatment before relying on it.</p>
            </div>
          </article>)}
        </div>
      </section>

      <section className="border border-[#3a342a] bg-[#111]/90 p-5 md:p-7" aria-labelledby="treatment-title">
        <div className="flex items-start gap-3"><ShieldAlert className="mt-1 h-5 w-5 text-amber-200" /><div><h2 id="treatment-title" className="font-display text-xl text-white">Reviewed precedent treatment</h2><p className="mt-1 text-xs leading-relaxed text-[#b8b8b8]">Check the limited, source-linked registry for recorded overruling or distinguishing treatment.</p></div></div>
        <form onSubmit={checkTreatment} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input value={precedentQuery} onChange={(event) => setPrecedentQuery(event.target.value)} required minLength={4} maxLength={240} placeholder="Case name or citation" className="min-w-0 flex-1 border border-[#454545] bg-[#090909] px-3 py-3 text-sm text-white outline-none placeholder:text-[#999] focus:border-amber-200/80" />
          <button type="submit" disabled={treatmentLoading || !credential} className="bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black disabled:opacity-50">{treatmentLoading ? "Checking…" : "Check treatment"}</button>
        </form>
        {treatmentError && <p role="alert" className="mt-3 text-sm text-rose-300">{treatmentError}</p>}
        {treatment && <div aria-live="polite" className="mt-4 space-y-3"><p className="text-sm text-[#ddd]">{treatment.message}</p>{treatment.matches.map((match) => <div key={match.case_name} className="border border-[#373737] bg-[#0b0b0b] p-4"><h3 className="text-sm font-medium text-white">{match.case_name}</h3><p className="mt-1 text-xs text-[#aaa]">{match.citations.join(" · ")}</p>{match.treatments.map((entry) => <div key={`${entry.treatment_case}-${entry.status_label}`} className="mt-4 border-l-2 border-amber-200/60 pl-3"><p className="text-sm font-medium text-amber-100">{entry.status_label}: {entry.treatment_case}</p><p className="mt-1 text-xs text-[#bbb]">{entry.treatment_citation} · {entry.date} · {entry.bench}</p><p className="mt-2 text-sm leading-relaxed text-[#ddd]">{entry.scope}</p><p className="mt-2 text-xs text-[#aaa]">Pinpoint: {entry.pinpoint}</p><a href={entry.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-amber-100 underline underline-offset-4">{entry.source_label}<ExternalLink className="h-3 w-3" /></a></div>)}</div>)}</div>}
        <p className="mt-4 border-t border-[#343434] pt-3 text-xs leading-relaxed text-amber-100/90">Coverage is limited to reviewed entries for Kharak Singh, M.P. Sharma, and Hamdard Dawakhana. An unknown result does not confirm that a case remains good law; this is not a comprehensive citator.</p>
      </section>

      <p className="border border-amber-300/30 bg-amber-950/45 p-4 text-xs leading-relaxed text-amber-50">This search uses curated Study Centre summaries with transparent term and concept-alias ranking. It does not search the complete Supreme Court or High Court judgment record, generate embeddings, or verify current case treatment. Confirm the official judgment and citation history before filing or advising.</p>
    </div>
  );
}
