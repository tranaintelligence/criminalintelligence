import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, BookOpen, ExternalLink, FileSearch, Gavel, LoaderCircle, Search, Scale, ShieldAlert } from "lucide-react";
import { StudentWorkspaceBackdrop } from "@/components/StudentWorkspaceBackdrop";
import {
  fetchDomainStudyBundle,
  STUDY_DOMAINS,
  type DomainJudgmentExtended,
  type LawDomainId,
} from "@/lib/student-study-domains";
import { authFetch, useTranaCredential } from "@/lib/trana-auth";
import { API_URL } from "@/lib/trana-backend";

export const Route = createFileRoute("/_authenticated/student/research")({
  head: () => ({
    meta: [
      { title: "Academic Case Research — TRANA Student" },
      { name: "description", content: "Search curated case summaries across TRANA's 16 legal study domains." },
      { property: "og:title", content: "Academic Case Research — TRANA Student" },
    ],
  }),
  component: StudentResearchPage,
});

type ResearchResult = DomainJudgmentExtended & { domainId: LawDomainId; domainTitle: string };
type PrecedentTreatment = {
  status_label: string;
  treatment_case: string;
  treatment_citation: string;
  court: string;
  date: string;
  bench: string;
  scope: string;
  pinpoint: string;
  source_label: string;
  source_url: string;
};
type PrecedentTreatmentResponse = {
  status: string;
  message: string;
  matches: Array<{ case_name: string; citations: string[]; treatments: PrecedentTreatment[] }>;
};
type RatioAnalysisResponse = {
  case_name: string;
  citation: string;
  source_url: string;
  analysis: string;
  notice: string;
};

function StudentResearchPage() {
  const { credential } = useTranaCredential();
  const [query, setQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<"all" | LawDomainId>("all");
  const [results, setResults] = useState<ResearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [precedentQuery, setPrecedentQuery] = useState("");
  const [precedentResult, setPrecedentResult] = useState<PrecedentTreatmentResponse | null>(null);
  const [precedentError, setPrecedentError] = useState("");
  const [precedentLoading, setPrecedentLoading] = useState(false);
  const [caseName, setCaseName] = useState("");
  const [caseCitation, setCaseCitation] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [judgmentText, setJudgmentText] = useState("");
  const [judgmentFile, setJudgmentFile] = useState<File | null>(null);
  const [ratioResult, setRatioResult] = useState<RatioAnalysisResponse | null>(null);
  const [ratioError, setRatioError] = useState("");
  const [ratioLoading, setRatioLoading] = useState(false);

  async function checkPrecedentTreatment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrecedentLoading(true);
    setPrecedentError("");
    setPrecedentResult(null);
    try {
      const response = await authFetch(
        `${API_URL}/api/research/precedent-treatment?q=${encodeURIComponent(precedentQuery.trim())}`,
        credential,
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not check precedent treatment.");
      setPrecedentResult(data as PrecedentTreatmentResponse);
    } catch (error) {
      setPrecedentError(error instanceof Error ? error.message : "Could not check precedent treatment.");
    } finally {
      setPrecedentLoading(false);
    }
  }

  async function analyzeRatio(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRatioLoading(true);
    setRatioError("");
    setRatioResult(null);
    try {
      let text = judgmentText.trim();
      if (judgmentFile) {
        if (judgmentFile.size > 15 * 1024 * 1024) throw new Error("Choose a judgment file smaller than 15 MB.");
        if (/\.txt$/i.test(judgmentFile.name)) {
          text = await judgmentFile.text();
        } else {
          const formData = new FormData();
          formData.append("file", judgmentFile);
          const extraction = await authFetch(`${API_URL}/api/extract`, credential, { method: "POST", body: formData });
          const extracted = await extraction.json();
          if (!extraction.ok || !extracted.text) throw new Error(extracted.detail || "Could not extract text from that file.");
          text = extracted.text;
        }
      }
      const response = await authFetch(`${API_URL}/api/research/ratio-analysis`, credential, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          case_name: caseName.trim(),
          citation: caseCitation.trim(),
          source_url: sourceUrl.trim(),
          judgment_text: text,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not analyze this judgment.");
      setRatioResult(data as RatioAnalysisResponse);
    } catch (error) {
      setRatioError(error instanceof Error ? error.message : "Could not analyze this judgment.");
    } finally {
      setRatioLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    Promise.allSettled(
      STUDY_DOMAINS.map(async (domain) => {
        const bundle = await fetchDomainStudyBundle(domain.id);
        const judgments = bundle.judgments?.length ? bundle.judgments : bundle.judgment ? [bundle.judgment] : [];
        return judgments
          .filter((judgment) => judgment.case_name?.trim() && judgment.citation?.trim() && judgment.citation !== "Landmark Authority")
          .map((judgment) => ({ ...judgment, domainId: domain.id, domainTitle: domain.title }));
      })
    ).then((settled) => {
      if (!active) return;
      const loaded = settled.flatMap((item) => item.status === "fulfilled" ? item.value : []);
      const unique = new Map<string, ResearchResult>();
      loaded.forEach((item) => unique.set(`${item.case_name}|${item.citation}`, item));
      setResults([...unique.values()]);
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const filteredResults = useMemo(() => {
    const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return results.filter((item) => {
      if (selectedDomain !== "all" && item.domainId !== selectedDomain) return false;
      const searchable = [item.case_name, item.citation, item.bench, item.date, item.summary, item.legal_significance,
        item.exam_application, item.domainTitle, ...(item.linked_sections || [])].join(" ").toLocaleLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [query, results, selectedDomain]);

  return (
    <div className="relative isolate mx-auto max-w-5xl space-y-7">
      <StudentWorkspaceBackdrop scene="research" />
      <header className="relative border-b border-[#292929] pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-medium text-white md:text-4xl">Academic Case Research</h1>
          <span className="border border-emerald-500/30 bg-emerald-950/30 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-emerald-300">Available now</span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#aaa]">
          Find curated case summaries from the Study Centre across 16 legal fields. Search by case name, citation, topic, statute, or legal principle.
        </p>
      </header>

      <section className="relative space-y-4" aria-labelledby="research-tools-heading">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-amber-200">Research pathways</p>
          <h2 id="research-tools-heading" className="mt-1 font-display text-xl text-white md:text-2xl">Explore the other research tools</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to="/student/converters" className="group border border-[#34302a] bg-[#111]/95 p-5 transition-colors hover:border-amber-300/50 hover:bg-[#17130f]">
            <div className="flex items-center gap-2 text-amber-200"><ArrowLeftRight className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Statutory transition matrix</span></div>
            <p className="mt-3 text-sm font-medium text-white">Compare IPC ↔ BNS, CrPC ↔ BNSS, and IEA ↔ BSA provisions.</p>
            <span className="mt-3 inline-block text-xs text-[#aaa] group-hover:text-amber-100">Open Law Converters →</span>
          </Link>
          <Link to="/student/simulator" className="group border border-[#34302a] bg-[#111]/95 p-5 transition-colors hover:border-amber-300/50 hover:bg-[#17130f]">
            <div className="flex items-center gap-2 text-amber-200"><Gavel className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Moot court & counter-arguments</span></div>
            <p className="mt-3 text-sm font-medium text-white">Practice submissions in a simulated courtroom with judicial and opposing responses.</p>
            <span className="mt-3 inline-block text-xs text-[#aaa] group-hover:text-amber-100">Open Case Simulator →</span>
          </Link>
          <a href="#case-collection" className="group border border-[#34302a] bg-[#111]/95 p-5 transition-colors hover:border-amber-300/50 hover:bg-[#17130f]">
            <div className="flex items-center gap-2 text-amber-200"><BookOpen className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Case principles & study notes</span></div>
            <p className="mt-3 text-sm font-medium text-white">Search curated case summaries, legal significance, citations, and linked provisions.</p>
            <span className="mt-3 inline-block text-xs text-[#aaa] group-hover:text-amber-100">Browse case collection ↓</span>
          </a>
          <details className="border border-[#34302a] bg-[#111]/95 p-5">
            <summary className="cursor-pointer list-none">
              <span className="flex items-center gap-2 text-[#c9b7a0]"><ShieldAlert className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Overruled & distinguished check</span></span>
              <span className="mt-3 block text-sm font-medium text-white">Check reviewed precedent treatment</span>
              <span className="mt-2 block text-xs leading-relaxed text-[#999]">Search the source-linked registry. Current reviewed entries cover Kharak Singh, M.P. Sharma, and Hamdard Dawakhana; an unknown result is not a good-law confirmation.</span>
            </summary>
            <form onSubmit={checkPrecedentTreatment} className="mt-4 space-y-3 border-t border-[#292929] pt-4">
              <label className="block text-xs text-[#bbb]" htmlFor="precedent-query">Case name or citation</label>
              <div className="flex gap-2">
                <input id="precedent-query" value={precedentQuery} onChange={(event) => setPrecedentQuery(event.target.value)} required minLength={4} maxLength={240}
                  placeholder="e.g. Kharak Singh or AIR 1963 SC 1295" className="min-w-0 flex-1 border border-[#353535] bg-[#090909] px-3 py-2.5 text-xs text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
                <button type="submit" disabled={precedentLoading || !credential} className="shrink-0 bg-white px-3 py-2.5 text-xs font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50">{precedentLoading ? "Checking…" : "Check"}</button>
              </div>
              {!credential && <p className="text-xs text-amber-200">Sign in to use precedent research.</p>}
              {precedentError && <p role="alert" className="text-xs text-rose-300">{precedentError}</p>}
              {precedentResult && <div aria-live="polite" className="space-y-3">
                <p className="text-xs leading-relaxed text-[#bbb]">{precedentResult.message}</p>
                {precedentResult.matches.map((match) => <div key={match.case_name} className="space-y-3 border border-[#34302a] bg-black/30 p-3">
                  <div><h3 className="text-sm font-medium text-white">{match.case_name}</h3><p className="mt-1 text-[0.7rem] text-[#999]">{match.citations.join(" · ")}</p></div>
                  {match.treatments.map((treatment) => <div key={`${treatment.treatment_case}-${treatment.status}`} className="border-l-2 border-amber-300/60 pl-3">
                    <p className="text-xs font-semibold text-amber-200">{treatment.status_label}: {treatment.treatment_case}</p>
                    <p className="mt-1 text-[0.7rem] text-[#bbb]">{treatment.treatment_citation} · {treatment.date} · {treatment.bench}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#ccc]">{treatment.scope}</p>
                    <p className="mt-2 text-[0.7rem] text-[#999]">Pinpoint: {treatment.pinpoint}</p>
                    <a href={treatment.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-amber-200 underline underline-offset-4">{treatment.source_label}<ExternalLink className="h-3 w-3" /></a>
                  </div>)}
                </div>)}
              </div>}
            </form>
          </details>
          <details className="border border-[#34302a] bg-[#111]/95 p-5">
            <summary className="cursor-pointer list-none">
              <span className="flex items-center gap-2 text-[#c9b7a0]"><FileSearch className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Ratio decidendi analysis</span></span>
              <span className="mt-3 block text-sm font-medium text-white">Analyze a judgment you provide</span>
              <span className="mt-2 block text-xs leading-relaxed text-[#999]">Upload a judgment PDF/DOCX/TXT or paste its text. The AI drafts issues, holding, reasoning, and paragraph pinpoints from the supplied text.</span>
            </summary>
            <form onSubmit={analyzeRatio} className="mt-4 space-y-3 border-t border-[#292929] pt-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1 text-xs text-[#bbb]">Case name
                  <input value={caseName} onChange={(event) => setCaseName(event.target.value)} required maxLength={240} placeholder="Case title" className="mt-1 w-full border border-[#353535] bg-[#090909] px-3 py-2.5 text-xs text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
                </label>
                <label className="space-y-1 text-xs text-[#bbb]">Citation (optional)
                  <input value={caseCitation} onChange={(event) => setCaseCitation(event.target.value)} maxLength={240} placeholder="e.g. (2014) 8 SCC 273" className="mt-1 w-full border border-[#353535] bg-[#090909] px-3 py-2.5 text-xs text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
                </label>
              </div>
              <label className="block space-y-1 text-xs text-[#bbb]">Official judgment URL (optional)
                <input type="url" value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} placeholder="https://..." className="mt-1 w-full border border-[#353535] bg-[#090909] px-3 py-2.5 text-xs text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
              </label>
              <label className="block space-y-1 text-xs text-[#bbb]">Upload judgment file (PDF, DOCX, or TXT; max 15 MB)
                <input type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" onChange={(event) => setJudgmentFile(event.target.files?.[0] || null)} className="mt-1 block w-full text-xs text-[#aaa] file:mr-3 file:border-0 file:bg-[#25211c] file:px-3 file:py-2 file:text-xs file:text-white" />
              </label>
              <label className="block space-y-1 text-xs text-[#bbb]">Or paste the judgment text
                <textarea value={judgmentText} onChange={(event) => setJudgmentText(event.target.value)} rows={5} placeholder="Paste the official judgment text. If a file is selected, its text is used instead." className="mt-1 w-full resize-y border border-[#353535] bg-[#090909] px-3 py-2.5 text-xs leading-relaxed text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
              </label>
              <button type="submit" disabled={ratioLoading || !credential} className="bg-white px-4 py-2.5 text-xs font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50">{ratioLoading ? "Analyzing judgment…" : "Draft ratio analysis"}</button>
              {!credential && <p className="text-xs text-amber-200">Sign in to use ratio analysis.</p>}
              {ratioError && <p role="alert" className="text-xs text-rose-300">{ratioError}</p>}
              {ratioResult && <article aria-live="polite" className="space-y-3 border border-[#34302a] bg-black/30 p-4">
                <div><h3 className="text-sm font-medium text-white">{ratioResult.case_name}</h3>{ratioResult.citation && <p className="mt-1 text-xs text-amber-200">{ratioResult.citation}</p>}</div>
                <div className="whitespace-pre-wrap text-xs leading-relaxed text-[#ddd]">{ratioResult.analysis || "The model did not return an analysis. Try a shorter relevant excerpt."}</div>
                <p className="border-t border-[#343434] pt-3 text-[0.7rem] leading-relaxed text-amber-100/80">{ratioResult.notice}</p>
                {ratioResult.source_url && <a href={ratioResult.source_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-amber-200 underline underline-offset-4">Open supplied judgment source<ExternalLink className="h-3 w-3" /></a>}
              </article>}
            </form>
          </details>
        </div>
        <p className="text-xs leading-relaxed text-[#888]">Case summaries and significance notes are study aids, not verified holdings. Check the full judgment before relying on a case.</p>
      </section>

      <section id="case-collection" className="relative space-y-5 border border-[#292929] bg-[#111]/95 p-5 md:p-7">
        <div className="flex items-start gap-3">
          <FileSearch className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
          <div>
            <h2 className="font-display text-xl text-white md:text-2xl">Search the curated case collection</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#999]">Results use the case summaries already included in TRANA’s Study Centre.</p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_16rem]">
          <label className="relative block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search"
              placeholder="Try “anticipatory bail”, “Article 21”, or a citation"
              className="w-full border border-[#353535] bg-[#090909] py-3 pl-10 pr-3 text-sm text-white outline-none placeholder:text-[#777] focus:border-amber-300/70" />
          </label>
          <select value={selectedDomain} onChange={(event) => setSelectedDomain(event.target.value as "all" | LawDomainId)}
            aria-label="Filter by legal field" className="border border-[#353535] bg-[#090909] px-3 py-3 text-sm text-white outline-none focus:border-amber-300/70">
            <option value="all">All legal fields</option>
            {STUDY_DOMAINS.map((domain) => <option key={domain.id} value={domain.id}>{domain.title}</option>)}
          </select>
        </div>

        <div className="flex items-center justify-between border-t border-[#292929] pt-4 text-xs text-[#999]">
          <span>{loading ? "Loading case summaries…" : `${filteredResults.length} ${filteredResults.length === 1 ? "case" : "cases"} found`}</span>
          {loading && <LoaderCircle className="h-4 w-4 animate-spin text-amber-300" aria-label="Loading" />}
        </div>

        {!loading && filteredResults.length === 0 && (
          <div className="border border-dashed border-[#353535] px-5 py-8 text-center text-sm text-[#aaa]">
            No matching case summaries. Try a broader topic or select all legal fields.
          </div>
        )}

        <div className="space-y-3">
          {filteredResults.map((item) => (
            <article key={`${item.case_name}-${item.citation}`} className="border border-[#2b2b2b] bg-[#0c0c0c] p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg text-white">{item.case_name}</h3>
                  <p className="mt-1 text-xs text-amber-200">{item.citation}{item.date ? ` · ${item.date}` : ""}</p>
                </div>
                <span className="border border-[#383838] px-2.5 py-1 text-[0.65rem] uppercase tracking-wider text-[#bbb]">{item.domainTitle}</span>
              </div>
              {item.bench && <p className="mt-3 flex items-center gap-2 text-xs text-[#999]"><Scale className="h-3.5 w-3.5" />{item.bench}</p>}
              {item.summary && <p className="mt-3 text-sm leading-relaxed text-[#d0d0d0]">{item.summary}</p>}
              {item.legal_significance && <p className="mt-3 border-l-2 border-amber-400/50 pl-3 text-sm leading-relaxed text-[#aaa]"><span className="text-amber-200">Legal significance: </span>{item.legal_significance}</p>}
              {!!item.linked_sections?.length && <p className="mt-3 flex items-start gap-2 text-xs text-[#999]"><BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span>{item.linked_sections.join(" · ")}</span></p>}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-3">
                <span className="text-[0.7rem] text-[#777]">Study Centre curated summary · confirm the judgment text before citing</span>
                {item.source_url && <a href={item.source_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-amber-200 underline decoration-amber-200/30 underline-offset-4 hover:text-amber-100">
                  {item.source_label || "Open source"}<ExternalLink className="h-3 w-3" />
                </a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="relative border border-amber-500/20 bg-amber-950/20 p-4 text-xs leading-relaxed text-amber-100/80">
        The treatment checker only covers reviewed entries in its small registry; “unknown” does not mean good law. Ratio analysis is an AI study draft based on the text you provide, and its source link is not independently verified. This is not a complete judgments database or citator. Verify the full judgment and current treatment before relying on a result.
      </p>
    </div>
  );
}
