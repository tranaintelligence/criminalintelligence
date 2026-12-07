import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useRef } from "react";
import {
  ArrowLeftRight,
  Search,
  BookOpen,
  Scale,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  X,
  AlertTriangle,
  Gavel,
  Film,
} from "lucide-react";
import { toast } from "sonner";
import {
  SectionMapping,
  fetchLawConverterMappings,
  compareSectionNumbers,
} from "@/lib/student-legal-library";
import { ConverterPixelExplainer } from "@/components/ConverterPixelExplainer";
import { StudentWorkspaceBackdrop } from "@/components/StudentWorkspaceBackdrop";

export const Route = createFileRoute("/_authenticated/student/converters")({
  head: () => ({
    meta: [
      { title: "Law Converters — TRANA Student" },
      {
        name: "description",
        content:
          "Bidirectional statutory transition concordance between IPC↔BNS, CrPC↔BNSS, and IEA↔BSA with side-by-side comparative analysis.",
      },
    ],
  }),
  component: StudentConvertersPage,
});

type ConverterPair = "IPC_BNS" | "CRPC_BNSS" | "IEA_BSA";

const QUICK_JUMP_PILLS: Record<ConverterPair, Array<{ label: string; query: string }>> = {
  IPC_BNS: [
    { label: "Conspiracy (120B ➔ 61)", query: "120B" },
    { label: "Sedition Repeal (124A ➔ 152)", query: "124A" },
    { label: "Murder (302 ➔ 103)", query: "302" },
    { label: "Dowry Death (304B ➔ 80)", query: "304B" },
    { label: "Theft (378 ➔ 303)", query: "378" },
    { label: "Cheating (420 ➔ 318)", query: "420" },
  ],
  CRPC_BNSS: [
    { label: "Notice of Arrest (41A ➔ 35)", query: "41A" },
    { label: "Zero FIR (154 ➔ 173)", query: "154" },
    { label: "Remand (167 ➔ 187)", query: "167" },
    { label: "Undertrial Bail (436A ➔ 479)", query: "436A" },
  ],
  IEA_BSA: [
    { label: "Confessions (24 ➔ 22)", query: "24" },
    { label: "Primary Digital Records (62 ➔ 57)", query: "62" },
    { label: "Electronic Certificate (65B ➔ 63)", query: "65B" },
  ],
};

function StudentConvertersPage() {
  const [activePair, setActivePair] = useState<ConverterPair>("IPC_BNS");
  const [searchQuery, setSearchQuery] = useState("");
  const [classificationFilter, setClassificationFilter] = useState<string>("all");
  const [mappings, setMappings] = useState<SectionMapping[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"src" | "tgt">("tgt");
  const [visibleCount, setVisibleCount] = useState<number>(60);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Determine source code based on active pair
  const sourceCode = useMemo(() => {
    switch (activePair) {
      case "IPC_BNS":
        return "IPC";
      case "CRPC_BNSS":
        return "CRPC";
      case "IEA_BSA":
        return "IEA";
    }
  }, [activePair]);

  useEffect(() => {
    let isCancelled = false;
    async function loadData() {
      setLoading(true);
      try {
        const data = await fetchLawConverterMappings(sourceCode, searchQuery);
        if (!isCancelled) {
          setMappings(data);
          setLoading(false);
        }
      } catch {
        if (!isCancelled) setLoading(false);
      }
    }

    const timer = setTimeout(loadData, searchQuery ? 200 : 0);
    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [sourceCode, searchQuery]);

  // Filter and sort mappings chronologically by section number (start to end)
  const filteredMappings = useMemo(() => {
    const base =
      classificationFilter === "all"
        ? mappings
        : classificationFilter === "mapped"
        ? mappings.filter(
            (m) => m.mapping_type.toLowerCase() !== "2023 provision"
          )
        : mappings.filter(
            (m) => m.mapping_type.toLowerCase() === classificationFilter.toLowerCase()
          );

    return [...base].sort((a, b) => {
      if (sortBy === "tgt") {
        const cmp = compareSectionNumbers(a.tgt_sec, b.tgt_sec);
        return cmp !== 0 ? cmp : compareSectionNumbers(a.src_sec, b.src_sec);
      }
      const cmp = compareSectionNumbers(a.src_sec, b.src_sec);
      return cmp !== 0 ? cmp : compareSectionNumbers(a.tgt_sec, b.tgt_sec);
    });
  }, [mappings, classificationFilter, sortBy]);

  // Quick range jump anchors (e.g. §1, §51, §101...) when viewing full sequence
  const rangeMarkers = useMemo(() => {
    if (sortBy !== "tgt" || filteredMappings.length < 25) return [];
    const step = filteredMappings.length > 400 ? 100 : 50;
    const markers: Array<{ label: string; sec: number }> = [];
    const maxSec = filteredMappings.reduce((mx, m) => {
      const n = parseInt(m.tgt_sec, 10);
      return !isNaN(n) && n > mx ? n : mx;
    }, 0);
    for (let s = 1; s <= maxSec; s += step) {
      markers.push({ label: `§${s}`, sec: s });
    }
    if (maxSec > 0 && markers[markers.length - 1]?.sec !== maxSec) {
      markers.push({ label: `§${maxSec}`, sec: maxSec });
    }
    return markers;
  }, [filteredMappings, sortBy]);

  function jumpToSectionBlock(targetNum: number) {
    const targetIdx = filteredMappings.findIndex((m) => {
      const n = parseInt(m.tgt_sec, 10);
      return !isNaN(n) && n >= targetNum;
    });
    if (targetIdx >= 0 && typeof document !== "undefined") {
      if (targetIdx + 20 > visibleCount) {
        setVisibleCount(Math.min(filteredMappings.length, targetIdx + 40));
      }
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(`conv-row-${targetIdx}`);
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
      });
    }
  }

  // Auto-open the first matching provision & reset progressive chunk count
  useEffect(() => {
    setVisibleCount(60);
    if (filteredMappings.length === 0) {
      setExpandedKey(null);
      return;
    }
    const first = filteredMappings[0];
    setExpandedKey(`${first.src_act}-${first.src_sec}-${first.tgt_act}-${first.tgt_sec}-0`);
  }, [filteredMappings]);

  // Incrementally append chunks ahead of scroll to maintain locked 60/120fps
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            prev < filteredMappings.length
              ? Math.min(filteredMappings.length, prev + 80)
              : prev
          );
        }
      },
      { rootMargin: "900px 0px" }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [filteredMappings.length, visibleCount]);

  const visibleMappings = useMemo(
    () => filteredMappings.slice(0, visibleCount),
    [filteredMappings, visibleCount]
  );

  function handleCopyMapping(item: SectionMapping, index?: number) {
    const text = `${item.src_act} Section ${item.src_sec} ➔ ${item.tgt_act} Section ${item.tgt_sec} (${item.title})\n\nChanges Summary: ${item.changes_summary || "Corresponding enactment under 2023 Sanhitas."}\nTransitional Rule: ${item.transitional_note || "Section 358 BNS / 531 BNSS savings clause applies."}`;
    navigator.clipboard.writeText(text);
    if (typeof index === "number") setCopiedIndex(index);
    toast.success("Comparative statutory citation copied to clipboard!");
    if (typeof index === "number") {
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  }

  return (
    <div className="relative isolate space-y-8 max-w-7xl mx-auto pb-16">
      <StudentWorkspaceBackdrop scene="converters" />
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
              <ArrowLeftRight className="h-4 w-4" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-wide">
              Law Converters
            </h1>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase tracking-wider font-semibold">
              Statutory Concordance
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-1 max-w-2xl leading-relaxed">
            Bidirectional concordance between colonial statutes and 2023 criminal enactments. Analyze changes in legal ingredients, punishments, procedural shifts, and transitional applicability safeguards.
          </p>
        </div>

        <Link
          to="/student/library"
          className="apple-glass-pill px-3.5 py-2 text-xs text-neutral-200 hover:text-white flex items-center gap-2 self-start sm:self-auto shrink-0 shadow-lg"
        >
          <BookOpen className="h-3.5 w-3.5 text-purple-400" />
          <span>Open Full Legal Library</span>
        </Link>
      </div>

      {/* Converter Pair Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <button
          onClick={() => {
            setActivePair("IPC_BNS");
            setSearchQuery("");
            setClassificationFilter("all");
          }}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activePair === "IPC_BNS"
              ? "bg-gradient-to-br from-[#2a1245]/90 via-[#190a2b]/95 to-[#0d0517]/98 border-purple-400/80 shadow-[0_0_28px_rgba(168,85,247,0.25)]"
              : "apple-glass-card hover:bg-white/[0.04] border-white/10"
          }`}
        >
          {activePair === "IPC_BNS" && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-500" />
          )}
          <div className="flex items-center justify-between">
            <span className={`text-xs font-mono font-bold ${activePair === "IPC_BNS" ? "text-purple-200" : "text-purple-400"}`}>
              Penal Code
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/25 text-purple-200 border border-purple-400/40 font-bold">
              Substantive
            </span>
          </div>
          <h3 className="text-base font-semibold text-white mt-2">IPC 1860 ↔ BNS 2023</h3>
          <p className="text-[11px] text-neutral-300 mt-1 line-clamp-2 font-light">
            Offences, definitions, general exceptions, mob lynching & community service punishments
          </p>
        </button>

        <button
          onClick={() => {
            setActivePair("CRPC_BNSS");
            setSearchQuery("");
            setClassificationFilter("all");
          }}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activePair === "CRPC_BNSS"
              ? "bg-gradient-to-br from-[#0c2448]/90 via-[#071730]/95 to-[#030b18]/98 border-sky-400/80 shadow-[0_0_28px_rgba(14,165,233,0.25)]"
              : "apple-glass-card hover:bg-white/[0.04] border-white/10"
          }`}
        >
          {activePair === "CRPC_BNSS" && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500" />
          )}
          <div className="flex items-center justify-between">
            <span className={`text-xs font-mono font-bold ${activePair === "CRPC_BNSS" ? "text-sky-200" : "text-sky-400"}`}>
              Criminal Procedure
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold">
              Procedural
            </span>
          </div>
          <h3 className="text-base font-semibold text-white mt-2">CrPC 1973 ↔ BNSS 2023</h3>
          <p className="text-[11px] text-neutral-300 mt-1 line-clamp-2 font-light">
            Arrests, Zero FIR, investigation, undertrial bail (Sec 479), & electronic summons
          </p>
        </button>

        <button
          onClick={() => {
            setActivePair("IEA_BSA");
            setSearchQuery("");
            setClassificationFilter("all");
          }}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activePair === "IEA_BSA"
              ? "bg-gradient-to-br from-[#092d24]/90 via-[#051e18]/95 to-[#020e0b]/98 border-emerald-400/80 shadow-[0_0_28px_rgba(16,185,129,0.25)]"
              : "apple-glass-card hover:bg-white/[0.04] border-white/10"
          }`}
        >
          {activePair === "IEA_BSA" && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-emerald-500" />
          )}
          <div className="flex items-center justify-between">
            <span className={`text-xs font-mono font-bold ${activePair === "IEA_BSA" ? "text-emerald-200" : "text-emerald-400"}`}>
              Evidence Law
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 border border-emerald-400/40 font-bold">
              Evidentiary
            </span>
          </div>
          <h3 className="text-base font-semibold text-white mt-2">IEA 1872 ↔ BSA 2023</h3>
          <p className="text-[11px] text-neutral-300 mt-1 line-clamp-2 font-light">
            Electronic records admissibility, certificates (Sec 63), confessions & burden of proof
          </p>
        </button>
      </div>

      {/* Quick Jump Section Pills */}
      <div className="space-y-2">
        <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-purple-400" />
          <span>High-Frequency Concordance Sections:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_JUMP_PILLS[activePair].map((pill, idx) => (
            <button
              key={idx}
              onClick={() => setSearchQuery(pill.query)}
              className={`apple-glass-pill px-3 py-1 text-xs transition-all cursor-pointer ${
                searchQuery === pill.query
                  ? "bg-purple-500/30 border-purple-400 text-white"
                  : "text-neutral-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {pill.label}
            </button>
          ))}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="apple-glass-pill px-2.5 py-1 text-xs text-rose-300 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <X className="h-3 w-3" />
              <span>Reset Search</span>
            </button>
          )}
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none" />
          <input
            type="text"
            placeholder={`Search section number or concept in both directions (e.g. '302', '103', 'murder', '436A', '479', '65B', '63')...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-24 py-3 text-xs md:text-sm text-white placeholder-neutral-500 bg-white/[0.04] hover:bg-white/[0.07] focus:bg-white/[0.08] border border-white/15 focus:border-purple-400/50 rounded-2xl shadow-lg transition-all outline-none font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Classification Filter Dropdown / Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/10 rounded-2xl overflow-x-auto shrink-0 text-xs">
          {[
            { id: "all", label: "All Sections" },
            { id: "mapped", label: "Concordance Mapped" },
            { id: "exact equivalent", label: "Exact Equivalent" },
            { id: "substantially similar", label: "Substantially Similar" },
            { id: "modified provision", label: "Modified Provision" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setClassificationFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all cursor-pointer ${
                classificationFilter === tab.id
                  ? "bg-purple-600/40 text-purple-200 border border-purple-500/40"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Concordance Results List (GPU-lightweight container without heavy backdrop-blur overhead) */}
      <div className="rounded-3xl bg-[#0e0c14]/95 border border-white/15 p-5 sm:p-6 md:p-8 space-y-5 shadow-xl min-w-0 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">
                Statutory Transition Matrix ({filteredMappings.length} provisions)
              </h3>
            </div>
            <span className="text-xs font-mono text-neutral-400 block">
              Ordered chronologically by section number — click any provision to watch its Situational Video &amp; Comparison
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/10 rounded-xl text-[11px] font-mono self-start lg:self-auto shrink-0">
            <span className="text-neutral-400 px-2">Order by:</span>
            <button
              type="button"
              onClick={() => setSortBy("tgt")}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                sortBy === "tgt"
                  ? "bg-purple-500/35 text-white border border-purple-400/60 font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {activePair === "IPC_BNS" ? "BNS (§ 1➔358)" : activePair === "CRPC_BNSS" ? "BNSS (§ 1➔531)" : "BSA (§ 1➔170)"}
            </button>
            <button
              type="button"
              onClick={() => setSortBy("src")}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                sortBy === "src"
                  ? "bg-purple-500/35 text-white border border-purple-400/60 font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {activePair === "IPC_BNS" ? "IPC (§)" : activePair === "CRPC_BNSS" ? "CrPC (§)" : "IEA (§)"}
            </button>
          </div>
        </div>

        {/* Section Range Jump Bar (Section 1 to End) */}
        {rangeMarkers.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pb-1">
            <span className="text-[11px] font-mono text-neutral-400">Jump to Section:</span>
            {rangeMarkers.map((mk) => (
              <button
                key={mk.sec}
                type="button"
                onClick={() => jumpToSectionBlock(mk.sec)}
                className="rounded-full bg-white/[0.06] hover:bg-purple-500/25 border border-white/15 hover:border-purple-400/50 px-2.5 py-1 text-[11px] font-mono text-purple-200 hover:text-white cursor-pointer transition-colors duration-150"
              >
                {mk.label}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-xs text-neutral-400 font-mono">
            Searching statutory concordance matrix...
          </div>
        ) : filteredMappings.length === 0 ? (
          <div className="text-center py-12 text-xs text-neutral-400 space-y-2">
            <p className="text-sm text-neutral-300">No concordance provisions found for your criteria.</p>
            <p className="text-[11px] text-neutral-500">
              Try searching with just the section number (e.g., "302" or "420") or clear the classification filter.
            </p>
          </div>
        ) : (
          <>
          <div className="grid grid-cols-1 gap-4">
            {visibleMappings.map((item, idx) => {
              const rowKey = `${item.src_act}-${item.src_sec}-${item.tgt_act}-${item.tgt_sec}-${idx}`;
              const isExpanded = expandedKey === rowKey;

              return (
                <div
                  id={`conv-row-${idx}`}
                  key={rowKey}
                  style={
                    isExpanded
                      ? undefined
                      : { contentVisibility: "auto", containIntrinsicSize: "auto 110px" }
                  }
                  className={`rounded-2xl border transition-colors duration-150 scroll-mt-6 min-w-0 overflow-hidden ${
                    isExpanded
                      ? "p-5 sm:p-6 md:p-8 bg-[#150f24] border-purple-400/70 shadow-lg"
                      : "p-5 md:p-6 bg-white/[0.03] hover:bg-purple-950/20 border-white/10 hover:border-purple-400/50"
                  }`}
                >
                  {/* Summary Row (responsive grid keeps buttons strictly inside card bounds) */}
                  <div
                    onClick={() => setExpandedKey(isExpanded ? null : rowKey)}
                    className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1.25fr)_auto] gap-4 sm:gap-5 items-center group cursor-pointer min-w-0"
                  >
                    {/* Left: Former Colonial Law */}
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700 font-bold shrink-0">
                          {item.src_act}
                        </span>
                        <span className="text-xs font-bold text-neutral-200 truncate">
                          Section {item.src_sec}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 line-clamp-1 font-light">
                        {item.src_wording || "Historical colonial provision"}
                      </p>
                    </div>

                    {/* Center: Transition Indicator */}
                    <div className="flex items-center gap-2 shrink-0 justify-start sm:justify-center">
                      <div
                        className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 ${
                          activePair === "IPC_BNS"
                            ? "bg-purple-500/20 border-purple-400/50 text-purple-200"
                            : activePair === "CRPC_BNSS"
                            ? "bg-sky-500/20 border-sky-400/50 text-sky-200"
                            : "bg-emerald-500/20 border-emerald-400/50 text-emerald-200"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold tracking-wide whitespace-nowrap ${
                          item.mapping_type.toLowerCase().includes("exact")
                            ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/50"
                            : item.mapping_type.toLowerCase().includes("modified")
                            ? "bg-amber-500/20 text-amber-200 border-amber-400/50"
                            : "bg-purple-500/20 text-purple-200 border-purple-400/50"
                        }`}
                      >
                        {item.mapping_type}
                      </span>
                    </div>

                    {/* Right: Enacted 2023 Law */}
                    <div className="min-w-0 space-y-1.5 sm:text-right">
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <span
                          className="text-xs md:text-sm font-bold text-white group-hover:text-purple-300 transition-colors font-['Times_New_Roman',_Times,_serif]"
                          style={{ fontFamily: "'Times New Roman', Times, serif" }}
                        >
                          Section {item.tgt_sec}
                        </span>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/25 text-purple-200 border border-purple-400/50 font-bold shrink-0">
                          {item.tgt_act}
                        </span>
                      </div>
                      <p
                        className="text-xs md:text-sm font-medium text-neutral-100 truncate w-full font-['Times_New_Roman',_Times,_serif]"
                        style={{ fontFamily: "'Times New Roman', Times, serif" }}
                      >
                        {item.title}
                      </p>
                    </div>

                    {/* Actions (GPU-lightweight pills without backdrop-filter blur) */}
                    <div
                      className="sm:col-span-3 xl:col-span-1 flex flex-wrap items-center justify-end gap-2 pt-3 xl:pt-0 border-t xl:border-t-0 border-white/10 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handleCopyMapping(item, idx)}
                        className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors duration-150"
                        title="Copy Citation"
                      >
                        {copiedIndex === idx ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedIndex === idx ? "Copied" : "Copy"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedKey(isExpanded ? null : rowKey)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer font-semibold transition-colors duration-150 whitespace-nowrap ${
                          isExpanded
                            ? "bg-purple-500/35 text-white border-purple-400/80"
                            : "text-purple-200 hover:text-white bg-purple-500/20 border-purple-400/50 hover:bg-purple-500/35"
                        }`}
                      >
                        <Film className="h-3.5 w-3.5 text-purple-300 shrink-0" />
                        <span>{isExpanded ? "Hide Analysis" : "Watch & Compare"}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Inline Comparative Analysis Panel (part of the normal page flow) */}
                  {isExpanded && (
                    <div className="mt-7 pt-7 border-t border-white/15 space-y-7">
                      {/* Inline Section Heading */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/35 font-semibold">
                            {item.mapping_type}
                          </span>
                          <span className="text-xs text-neutral-400 font-mono">
                            Concordance Comparative Analysis
                          </span>
                        </div>
                        <h4
                          className="text-xl md:text-2xl font-bold text-white font-['Times_New_Roman',_Times,_serif] leading-snug"
                          style={{ fontFamily: "'Times New Roman', Times, serif" }}
                        >
                          {item.src_act} Section {item.src_sec} ➔ {item.tgt_act} Section {item.tgt_sec}
                        </h4>
                        <p
                          className="text-sm md:text-base text-neutral-300 font-['Times_New_Roman',_Times,_serif]"
                          style={{ fontFamily: "'Times New Roman', Times, serif" }}
                        >
                          {item.title}
                        </p>
                      </div>

                      {/* 16-Bit Animated Pixel Section Walkthrough Video */}
                      <ConverterPixelExplainer item={item} />

                      {/* Mandatory Transitional Applicability Alert */}
                      <div className="p-5 md:p-6 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs md:text-sm leading-relaxed flex items-start gap-4">
                        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <span className="font-semibold text-amber-300 block font-mono text-[11px] uppercase tracking-wider">
                            Mandatory Legal Safeguard: Repeal &amp; Savings (Section 358 BNS / Section 531 BNSS)
                          </span>
                          <p className="leading-relaxed">
                            {item.transitional_note ||
                              "Conduct or procedural stages that occurred prior to 1 July 2024 remain governed by the older statutes. Do not mechanically replace sections without verifying the date of commission."}
                          </p>
                        </div>
                      </div>

                      {/* Side-by-Side Bare Act Statutory Text */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
                        {/* Former Colonial Law */}
                        <div className="p-6 md:p-7 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                            <span className="text-xs font-mono text-neutral-300 font-bold">
                              {item.src_act} • Section {item.src_sec}
                            </span>
                            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-white/10">
                              Former Law
                            </span>
                          </div>
                          <div
                            className="text-sm md:text-base text-neutral-200 leading-7 max-h-64 overflow-y-auto pr-2 font-['Times_New_Roman',_Times,_serif]"
                            style={{ fontFamily: "'Times New Roman', Times, serif" }}
                          >
                            {item.src_wording || "Statutory text recorded in former code."}
                          </div>
                        </div>

                        {/* Enacted 2023 Law */}
                        <div className="p-6 md:p-7 rounded-2xl bg-purple-950/25 border border-purple-500/35 space-y-4">
                          <div className="flex items-center justify-between gap-2 border-b border-purple-500/25 pb-3">
                            <span className="text-xs font-mono text-purple-300 font-bold">
                              {item.tgt_act} • Section {item.tgt_sec}
                            </span>
                            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30">
                              Enacted 2023 Sanhita
                            </span>
                          </div>
                          <div
                            className="text-sm md:text-base text-neutral-100 leading-7 max-h-64 overflow-y-auto pr-2 font-['Times_New_Roman',_Times,_serif]"
                            style={{ fontFamily: "'Times New Roman', Times, serif" }}
                          >
                            {item.tgt_wording || "Official statutory text as notified in the Gazette of India."}
                          </div>
                        </div>
                      </div>

                      {/* Legal Changes & Punishment Breakdown */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
                        <div className="p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5">
                          <div className="flex items-center gap-2 text-purple-300 text-xs font-semibold">
                            <Sparkles className="h-4 w-4 shrink-0" />
                            <span>Substantive Ingredients &amp; Changes:</span>
                          </div>
                          <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">
                            {item.changes_summary || "Statutory alignment for the 2023 Sanhita framework."}
                          </p>
                        </div>

                        <div className="p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5">
                          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                            <Gavel className="h-4 w-4 shrink-0" />
                            <span>Punishment &amp; Procedural Shifts:</span>
                          </div>
                          <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">
                            {item.punishment_comparison || "Punishment and procedure calibrated under the new Sanhita framework."}
                          </p>
                          {item.procedural_shift && (
                            <p className="text-xs text-neutral-400 pt-1">
                              <strong className="text-neutral-300">Procedure:</strong> {item.procedural_shift}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Inline Actions Footer */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => handleCopyMapping(item, idx)}
                          className="apple-glass-pill px-5 py-2.5 text-xs text-neutral-200 hover:text-white flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
                        >
                          <Copy className="h-3.5 w-3.5 text-purple-400" />
                          <span>Copy Full Comparative Citation</span>
                        </button>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                          <Link
                            to="/student/library"
                            search={{
                              act: item.tgt_act.toLowerCase().includes("bnss")
                                ? "bnss-2023"
                                : item.tgt_act.toLowerCase().includes("bsa")
                                ? "bsa-2023"
                                : "bns-2023",
                              section: item.tgt_sec,
                            }}
                            className="bg-white text-black hover:bg-neutral-200 px-5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-md flex-1 sm:flex-initial"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Open in Legal Library</span>
                          </Link>

                          <button
                            type="button"
                            onClick={() => setExpandedKey(null)}
                            className="apple-glass-pill px-5 py-2.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <ChevronUp className="h-3.5 w-3.5" />
                            <span>Collapse</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {visibleCount < filteredMappings.length && (
            <div
              ref={loadMoreRef}
              className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-mono text-neutral-400"
            >
              <span>
                Showing {visibleCount} of {filteredMappings.length} sections smoothly...
              </span>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredMappings.length)}
                className="rounded-full bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/50 px-4 py-1.5 text-purple-200 hover:text-white cursor-pointer transition-colors"
              >
                Show All {filteredMappings.length} Sections
              </button>
            </div>
          )}
        </>
        )}
      </div>
    </div>
  );
}
