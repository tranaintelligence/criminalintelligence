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

function StudentResearchPage() {
  const [query, setQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<"all" | LawDomainId>("all");
  const [results, setResults] = useState<ResearchResult[]>([]);
  const [loading, setLoading] = useState(true);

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
          <div className="border border-[#34302a] bg-[#111]/95 p-5">
            <div className="flex items-center gap-2 text-[#c9b7a0]"><ShieldAlert className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Overruled & distinguished check</span></div>
            <p className="mt-3 text-sm font-medium text-white">Precedent treatment tracking</p>
            <p className="mt-2 text-xs leading-relaxed text-[#999]">Not available yet. Reliable status checks need a maintained citation-history source; verify subsequent treatment in the full judgment and a current citator.</p>
          </div>
          <div className="border border-[#34302a] bg-[#111]/95 p-5">
            <div className="flex items-center gap-2 text-[#c9b7a0]"><FileSearch className="h-4 w-4" /><span className="font-mono text-xs uppercase tracking-wider">Ratio decidendi analysis</span></div>
            <p className="mt-3 text-sm font-medium text-white">Judgment-level ratio extraction</p>
            <p className="mt-2 text-xs leading-relaxed text-[#999]">Automated extraction is not available yet. Current records are curated study summaries, not complete judgment texts for reliable ratio analysis.</p>
          </div>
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
        Coverage is limited to the curated materials currently available in TRANA’s Study Centre. This page does not provide a complete Supreme Court or High Court database, judgment-status checking, or automated ratio extraction. Verify the full judgment and its current treatment before relying on a result.
      </p>
    </div>
  );
}
