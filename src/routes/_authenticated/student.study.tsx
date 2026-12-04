import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useRef } from "react";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Layers,
  Search,
  Scale,
  Landmark,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Flame,
  Timer,
  ChevronDown,
  ChevronUp,
  Gavel,
  ShieldCheck,
  ArrowLeft,
  Briefcase,
  Building2,
  Cpu,
  Globe,
  HeartPulse,
  Newspaper,
  Receipt,
  Lightbulb,
  GitBranch,
  Users,
  Home,
} from "lucide-react";
import { toast } from "sonner";
import {
  MCQQuestion,
  DailyQuestion,
  JudgmentOfTheDay,
  fetchStudyMCQs,
  fetchDailyLegalQuestion,
  fetchJudgmentOfTheDay,
  fetchSectionDetail,
} from "@/lib/student-legal-library";
import {
  LawDomainId,
  LawDomainGroup,
  LawDomainMeta,
  DomainAccent,
  DomainConceptDetail,
  DomainStudyBundle,
  DomainProgressEntry,
  STUDY_DOMAINS,
  DOMAIN_GROUP_META,
  fetchStudyDomains,
  fetchDomainStudyBundle,
  fetchDomainConceptDetail,
  getDomainProgressMap,
  recordDomainQuizResult,
} from "@/lib/student-study-domains";

export const Route = createFileRoute("/_authenticated/student/study")({
  validateSearch: (
    search: Record<string, unknown>
  ): { domain?: string | undefined; tab?: string | undefined } => ({
    domain: typeof search["domain"] === "string" ? search["domain"] : undefined,
    tab: typeof search["tab"] === "string" ? search["tab"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Study Centre — 16 Legal Domains — TRANA Student" },
      {
        name: "description",
        content:
          "Comprehensive 16-domain legal academic hub covering Criminal, Constitutional, Civil, Administrative, Family, Property, Jurisprudence, IP, Tax, Labour, Banking/IBC, Cyber & Privacy, International, Media, Health Law & Law Structures.",
      },
    ],
  }),
  component: StudentStudyPage,
});

type StudyTab =
  | "mcq"
  | "explainer"
  | "daily_question"
  | "judgment_of_day"
  | "examprep";

const QUICK_CRIMINAL_EXPLAINERS = [
  { act: "BNS", sec: "103", label: "BNS 103: Murder & Mob Lynching" },
  { act: "BNS", sec: "303", label: "BNS 303: Theft & Community Service" },
  { act: "BNS", sec: "318", label: "BNS 318: Cheating & Inducing Delivery" },
  { act: "BNS", sec: "152", label: "BNS 152: Acts Endangering Sovereignty" },
  { act: "BNSS", sec: "35", label: "BNSS 35: Mandatory Notice of Arrest" },
  { act: "BNSS", sec: "173", label: "BNSS 173: Zero FIR Registration" },
  { act: "BNSS", sec: "479", label: "BNSS 479: Undertrial Bail Rights" },
  { act: "BSA", sec: "63", label: "BSA 63: Electronic Record Certificate" },
  { act: "NDPS", sec: "37", label: "NDPS 37: Twin Conditions of Bail" },
  { act: "POCSO", sec: "4", label: "POCSO 4: Penetrative Sexual Assault" },
];

// Explicit Tailwind classes so CSS production treeshaking preserves every jewel gradient
const ACCENT_STYLES: Record<
  DomainAccent,
  {
    card: string;
    topBar: string;
    iconBox: string;
    badge: string;
    chip: string;
    actionText: string;
  }
> = {
  amber: {
    card: "bg-gradient-to-br from-[#271b0b]/90 via-[#181105]/95 to-[#0d0902]/98 border-amber-500/40 hover:border-amber-400/85 hover:shadow-[0_14px_35px_rgba(245,158,11,0.2)]",
    topBar: "bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600",
    iconBox: "bg-amber-500/20 border-amber-400/50 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.3)]",
    badge: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    chip: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    actionText: "text-amber-300 group-hover:text-amber-200",
  },
  purple: {
    card: "bg-gradient-to-br from-[#260f3a]/90 via-[#180927]/95 to-[#0e0417]/98 border-purple-500/40 hover:border-purple-400/85 hover:shadow-[0_14px_35px_rgba(168,85,247,0.25)]",
    topBar: "bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-500",
    iconBox: "bg-purple-500/20 border-purple-400/50 text-purple-200 shadow-[0_0_16px_rgba(168,85,247,0.3)]",
    badge: "bg-purple-500/20 text-purple-200 border-purple-400/40",
    chip: "bg-purple-500/15 text-purple-300 border-purple-500/25",
    actionText: "text-purple-300 group-hover:text-purple-200",
  },
  sky: {
    card: "bg-gradient-to-br from-[#0c2448]/90 via-[#071730]/95 to-[#030b18]/98 border-sky-500/40 hover:border-sky-400/85 hover:shadow-[0_14px_35px_rgba(14,165,233,0.22)]",
    topBar: "bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500",
    iconBox: "bg-sky-500/20 border-sky-400/50 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.3)]",
    badge: "bg-sky-500/20 text-sky-200 border-sky-400/40",
    chip: "bg-sky-500/15 text-sky-300 border-sky-500/25",
    actionText: "text-sky-300 group-hover:text-sky-200",
  },
  indigo: {
    card: "bg-gradient-to-br from-[#191642]/90 via-[#100e2b]/95 to-[#080716]/98 border-indigo-500/40 hover:border-indigo-400/85 hover:shadow-[0_14px_35px_rgba(99,102,241,0.22)]",
    topBar: "bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-500",
    iconBox: "bg-indigo-500/20 border-indigo-400/50 text-indigo-200 shadow-[0_0_16px_rgba(99,102,241,0.3)]",
    badge: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
    chip: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
    actionText: "text-indigo-300 group-hover:text-indigo-200",
  },
  fuchsia: {
    card: "bg-gradient-to-br from-[#34113d]/90 via-[#210927]/95 to-[#110414]/98 border-fuchsia-500/40 hover:border-fuchsia-400/85 hover:shadow-[0_14px_35px_rgba(217,70,239,0.22)]",
    topBar: "bg-gradient-to-r from-fuchsia-500 via-pink-400 to-purple-500",
    iconBox: "bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.3)]",
    badge: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40",
    chip: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25",
    actionText: "text-fuchsia-300 group-hover:text-fuchsia-200",
  },
  emerald: {
    card: "bg-gradient-to-br from-[#092d24]/90 via-[#051e18]/95 to-[#020e0b]/98 border-emerald-500/40 hover:border-emerald-400/85 hover:shadow-[0_14px_35px_rgba(16,185,129,0.22)]",
    topBar: "bg-gradient-to-r from-teal-400 via-emerald-300 to-emerald-500",
    iconBox: "bg-emerald-500/20 border-emerald-400/50 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.3)]",
    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    chip: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    actionText: "text-emerald-300 group-hover:text-emerald-200",
  },
  rose: {
    card: "bg-gradient-to-br from-[#38121f]/90 via-[#240a13]/95 to-[#120409]/98 border-rose-500/40 hover:border-rose-400/85 hover:shadow-[0_14px_35px_rgba(244,63,94,0.22)]",
    topBar: "bg-gradient-to-r from-rose-500 via-pink-400 to-red-500",
    iconBox: "bg-rose-500/20 border-rose-400/50 text-rose-200 shadow-[0_0_16px_rgba(244,63,94,0.3)]",
    badge: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    chip: "bg-rose-500/15 text-rose-300 border-rose-500/25",
    actionText: "text-rose-300 group-hover:text-rose-200",
  },
  teal: {
    card: "bg-gradient-to-br from-[#0a2f2f]/90 via-[#061f20]/95 to-[#020f10]/98 border-teal-500/40 hover:border-teal-400/85 hover:shadow-[0_14px_35px_rgba(20,184,166,0.22)]",
    topBar: "bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-400",
    iconBox: "bg-teal-500/20 border-teal-400/50 text-teal-200 shadow-[0_0_16px_rgba(20,184,166,0.3)]",
    badge: "bg-teal-500/20 text-teal-200 border-teal-400/40",
    chip: "bg-teal-500/15 text-teal-300 border-teal-500/25",
    actionText: "text-teal-300 group-hover:text-teal-200",
  },
  violet: {
    card: "bg-gradient-to-br from-[#231247]/90 via-[#160a2e]/95 to-[#0b0419]/98 border-violet-500/40 hover:border-violet-400/85 hover:shadow-[0_14px_35px_rgba(139,92,246,0.22)]",
    topBar: "bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-500",
    iconBox: "bg-violet-500/20 border-violet-400/50 text-violet-200 shadow-[0_0_16px_rgba(139,92,246,0.3)]",
    badge: "bg-violet-500/20 text-violet-200 border-violet-400/40",
    chip: "bg-violet-500/15 text-violet-300 border-violet-500/25",
    actionText: "text-violet-300 group-hover:text-violet-200",
  },
  cyan: {
    card: "bg-gradient-to-br from-[#09293b]/90 via-[#051a27]/95 to-[#020c13]/98 border-cyan-500/40 hover:border-cyan-400/85 hover:shadow-[0_14px_35px_rgba(6,182,212,0.22)]",
    topBar: "bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-400",
    iconBox: "bg-cyan-500/20 border-cyan-400/50 text-cyan-200 shadow-[0_0_16px_rgba(6,182,212,0.3)]",
    badge: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
    chip: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
    actionText: "text-cyan-300 group-hover:text-cyan-200",
  },
  pink: {
    card: "bg-gradient-to-br from-[#39122c]/90 via-[#240a1b]/95 to-[#12040d]/98 border-pink-500/40 hover:border-pink-400/85 hover:shadow-[0_14px_35px_rgba(236,72,153,0.22)]",
    topBar: "bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-500",
    iconBox: "bg-pink-500/20 border-pink-400/50 text-pink-200 shadow-[0_0_16px_rgba(236,72,153,0.3)]",
    badge: "bg-pink-500/20 text-pink-200 border-pink-400/40",
    chip: "bg-pink-500/15 text-pink-300 border-pink-500/25",
    actionText: "text-pink-300 group-hover:text-pink-200",
  },
};

function getDomainIcon(id: LawDomainId) {
  switch (id) {
    case "criminal-law":
      return Gavel;
    case "constitutional-law":
      return Landmark;
    case "civil-law":
      return Scale;
    case "administrative-law":
      return ShieldCheck;
    case "jurisprudence":
      return BookOpen;
    case "law-structures":
      return GitBranch;
    case "family-law":
      return Users;
    case "property-real-estate":
      return Home;
    case "labour-employment":
      return Briefcase;
    case "ip-law":
      return Lightbulb;
    case "tax-law":
      return Receipt;
    case "banking-finance-ibc":
      return Building2;
    case "cyber-data-privacy":
      return Cpu;
    case "media-entertainment":
      return Newspaper;
    case "health-medical":
      return HeartPulse;
    case "international-law":
      return Globe;
    default:
      return GraduationCap;
  }
}

function StudentStudyPage() {
  const navigate = useNavigate();
  const searchParams = Route.useSearch();
  const activeDomainParam = searchParams.domain as LawDomainId | undefined;
  const activeTabParam = searchParams.tab as StudyTab | undefined;

  const [domains, setDomains] = useState<LawDomainMeta[]>(STUDY_DOMAINS);
  const [directorySearch, setDirectorySearch] = useState("");
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<
    "all" | LawDomainGroup
  >("all");
  const [domainProgress, setDomainProgress] = useState<
    Record<string, DomainProgressEntry>
  >({});

  // Active Domain Study Workspace State
  const validDomainIds = useMemo(
    () => new Set(domains.map((d) => d.id)),
    [domains]
  );
  const activeDomainId: LawDomainId | null =
    activeDomainParam && validDomainIds.has(activeDomainParam)
      ? activeDomainParam
      : null;

  const activeDomainMeta = useMemo(
    () => domains.find((d) => d.id === activeDomainId) || null,
    [domains, activeDomainId]
  );

  const [activeTab, setActiveTab] = useState<StudyTab>("mcq");
  const [loadingBundle, setLoadingBundle] = useState(false);
  const [domainBundle, setDomainBundle] = useState<DomainStudyBundle | null>(
    null
  );

  // MCQ State
  const [allMcqs, setAllMcqs] = useState<MCQQuestion[]>([]);
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>("all");
  const [currentMcqIndex, setCurrentMcqIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Timer Mode State (60s countdown)
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Daily Question & Judgment of the Day
  const [dailyQ, setDailyQ] = useState<DailyQuestion | null>(null);
  const [dailySelectedOption, setDailySelectedOption] = useState<number | null>(
    null
  );
  const [dailySubmitted, setDailySubmitted] = useState(false);
  const [jotd, setJotd] = useState<JudgmentOfTheDay | null>(null);

  // Bare Act / Concept Explainer State
  const [explainerAct, setExplainerAct] = useState("BNS");
  const [explainerSection, setExplainerSection] = useState("303");
  const [criminalExplainerResult, setCriminalExplainerResult] = useState<any>(
    null
  );
  const [conceptQuery, setConceptQuery] = useState("");
  const [domainConceptResult, setDomainConceptResult] =
    useState<DomainConceptDetail | null>(null);
  const [loadingExplainer, setLoadingExplainer] = useState(false);

  // Expanded Revision Guide Index
  const [expandedGuide, setExpandedGuide] = useState<number | null>(0);

  // Sync optional tab param
  useEffect(() => {
    if (
      activeTabParam &&
      ["mcq", "explainer", "daily_question", "judgment_of_day", "examprep"].includes(
        activeTabParam
      )
    ) {
      setActiveTab(activeTabParam);
    }
  }, [activeTabParam]);

  // Load domain catalog and local study progress
  useEffect(() => {
    setDomainProgress(getDomainProgressMap());
    fetchStudyDomains().then((list) => {
      if (list.length > 0) setDomains(list);
    });
  }, []);

  // Load workspace bundle when entering a specific domain
  useEffect(() => {
    if (!activeDomainId) return;

    let cancelled = false;
    async function loadDomainWorkspace(domainId: LawDomainId) {
      setLoadingBundle(true);
      // Reset ephemeral quiz/daily state when switching domains
      setSelectedTopicFilter("all");
      setCurrentMcqIndex(0);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setScore(0);
      setStreak(0);
      setQuizCompleted(false);
      setDailySelectedOption(null);
      setDailySubmitted(false);
      setExpandedGuide(0);
      setConceptQuery("");

      try {
        if (domainId === "criminal-law") {
          const [qList, dq, j, defaultDetail] = await Promise.all([
            fetchStudyMCQs(),
            fetchDailyLegalQuestion(),
            fetchJudgmentOfTheDay(),
            fetchSectionDetail("BNS", "303"),
          ]);
          if (cancelled) return;
          setAllMcqs(qList);
          setDailyQ(dq);
          setJotd(j);
          setCriminalExplainerResult(defaultDetail);
          setExplainerAct("BNS");
          setExplainerSection("303");
          setDomainBundle(null);
          setDomainConceptResult(null);
        } else {
          const bundle = await fetchDomainStudyBundle(domainId);
          if (cancelled) return;
          setDomainBundle(bundle);
          setAllMcqs(bundle.mcqs || []);
          setDailyQ(bundle.daily_question);
          setJotd(bundle.judgment);
          setDomainConceptResult(
            bundle.concepts && bundle.concepts.length > 0
              ? bundle.concepts[0]!
              : null
          );
          if (bundle.concepts && bundle.concepts.length > 0) {
            setConceptQuery(bundle.concepts[0]!.section_number);
          }
        }
      } finally {
        if (!cancelled) setLoadingBundle(false);
      }
    }

    loadDomainWorkspace(activeDomainId);
    return () => {
      cancelled = true;
    };
  }, [activeDomainId]);

  // Sub-filter pills computed dynamically from the domain's MCQs
  const availableActFilters = useMemo(() => {
    if (activeDomainId === "criminal-law") {
      return [
        { id: "all", label: "All Criminal Laws" },
        { id: "BNS", label: "BNS 2023" },
        { id: "BNSS", label: "BNSS 2023" },
        { id: "BSA", label: "BSA 2023" },
        { id: "POCSO", label: "POCSO" },
        { id: "NDPS", label: "NDPS" },
      ];
    }
    const acts = Array.from(new Set(allMcqs.map((m) => m.act).filter(Boolean)));
    return [
      { id: "all", label: "All Topics" },
      ...acts.map((a) => ({ id: a, label: a })),
    ];
  }, [activeDomainId, allMcqs]);

  // Filtered MCQs
  const filteredMcqs = useMemo(() => {
    if (selectedTopicFilter === "all") return allMcqs;
    return allMcqs.filter((m) =>
      m.act.toUpperCase().includes(selectedTopicFilter.toUpperCase())
    );
  }, [allMcqs, selectedTopicFilter]);

  const currentMcq = filteredMcqs[currentMcqIndex];

  // Timer logic
  useEffect(() => {
    if (!activeDomainId || !timerEnabled || isAnswerSubmitted || quizCompleted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    setTimeLeft(60);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleAutoSubmitOnTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeDomainId, currentMcqIndex, timerEnabled, isAnswerSubmitted, quizCompleted]);

  function openDomain(domainId: LawDomainId) {
    navigate({
      to: "/student/study",
      search: { domain: domainId },
    });
  }

  function backToDirectory() {
    navigate({
      to: "/student/study",
      search: {},
    });
  }

  function handleAutoSubmitOnTimeout() {
    setIsAnswerSubmitted(true);
    setStreak(0);
    toast.error("Time expired! Answer submitted automatically.");
  }

  async function handleSearchCriminalExplainer(
    e?: React.FormEvent,
    customAct?: string,
    customSec?: string
  ) {
    if (e) e.preventDefault();
    const actToUse = customAct || explainerAct;
    const secToUse = (customSec || explainerSection).trim();
    if (!secToUse) return;

    setLoadingExplainer(true);
    try {
      const detail = await fetchSectionDetail(actToUse, secToUse);
      setCriminalExplainerResult(detail);
      setExplainerAct(actToUse);
      setExplainerSection(secToUse);
    } finally {
      setLoadingExplainer(false);
    }
  }

  async function handleSearchDomainConcept(
    e?: React.FormEvent,
    customKey?: string
  ) {
    if (e) e.preventDefault();
    if (!activeDomainId || activeDomainId === "criminal-law") return;
    const keyToUse = (customKey || conceptQuery).trim();
    if (!keyToUse) return;

    setLoadingExplainer(true);
    try {
      const detail = await fetchDomainConceptDetail(activeDomainId, keyToUse);
      setDomainConceptResult(detail);
      if (detail?.section_number && !customKey) {
        setConceptQuery(keyToUse);
      }
    } finally {
      setLoadingExplainer(false);
    }
  }

  function handleOptionSelect(idx: number) {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  }

  function handleSubmitAnswer() {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    const curr = filteredMcqs[currentMcqIndex];
    if (curr && selectedOption === curr.correct_index) {
      const nextScore = score + 1;
      setScore(nextScore);
      setStreak((prev) => prev + 1);
      toast.success("Correct answer! Statutory ratio displayed.");
      if (activeDomainId && currentMcqIndex === filteredMcqs.length - 1) {
        setDomainProgress(
          recordDomainQuizResult(activeDomainId, nextScore, filteredMcqs.length)
        );
      }
    } else {
      setStreak(0);
      toast.error("Incorrect choice. Review statutory ratio below.");
      if (activeDomainId && currentMcqIndex === filteredMcqs.length - 1) {
        setDomainProgress(
          recordDomainQuizResult(activeDomainId, score, filteredMcqs.length)
        );
      }
    }
  }

  function handleNextQuestion() {
    if (currentMcqIndex < filteredMcqs.length - 1) {
      setCurrentMcqIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizCompleted(true);
      if (activeDomainId) {
        setDomainProgress(
          recordDomainQuizResult(activeDomainId, score, filteredMcqs.length)
        );
      }
      toast.success("Quiz completed! Review your score summary below.");
    }
  }

  function handleResetQuiz() {
    setCurrentMcqIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setStreak(0);
    setQuizCompleted(false);
    setTimeLeft(60);
  }

  function handleTopicFilterChange(topic: string) {
    setSelectedTopicFilter(topic);
    setCurrentMcqIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setStreak(0);
    setQuizCompleted(false);
  }

  // Filtered groups for Directory View
  const filteredGroups = useMemo(() => {
    const q = directorySearch.toLowerCase().trim();
    return DOMAIN_GROUP_META.filter(
      (g) => selectedGroupFilter === "all" || g.id === selectedGroupFilter
    )
      .map((grp) => {
        const items = domains.filter((d) => {
          if (d.group !== grp.id) return false;
          if (!q) return true;
          return (
            d.title.toLowerCase().includes(q) ||
            d.tagline.toLowerCase().includes(q) ||
            d.statutes.some((s) => s.toLowerCase().includes(q))
          );
        });
        return { ...grp, items };
      })
      .filter((g) => g.items.length > 0);
  }, [domains, directorySearch, selectedGroupFilter]);

  // ══════════════════════════════════════════════════════════════════════════
  // RENDER VIEW 1: 16-DOMAIN LEGAL STUDY DIRECTORY
  // ══════════════════════════════════════════════════════════════════════════
  if (!activeDomainId || !activeDomainMeta) {
    const practicedCount = Object.keys(domainProgress).length;

    return (
      <div className="space-y-8 max-w-7xl mx-auto pb-16">
        {/* Ambient Glow */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
          <div className="absolute top-12 left-1/4 w-[520px] h-[300px] bg-emerald-900/[0.08] blur-[150px] rounded-full" />
          <div className="absolute top-36 right-12 w-[480px] h-[280px] bg-purple-900/[0.12] blur-[150px] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.25)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h1 className="font-display text-2xl md:text-4xl font-semibold text-white tracking-wide">
                Study Centre
              </h1>
              <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/40 uppercase tracking-wider font-bold">
                16 Legal Domains
              </span>
              {practicedCount > 0 && (
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 font-bold">
                  {practicedCount} / {domains.length} Practiced
                </span>
              )}
            </div>
            <p className="text-xs md:text-sm text-neutral-300 max-w-3xl leading-relaxed font-light">
              Select any legal discipline below to practice timed MCQ drills, explore doctrine and statutory explainers, solve daily moot problems, study landmark Supreme Court rulings, and inspect court/tribunal structures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/student/library"
              className="apple-glass-pill px-4 py-2 text-xs text-amber-200 hover:text-white border-amber-500/30 flex items-center gap-2 shadow-lg"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>Criminal Bare Act Library</span>
            </Link>
            <Link
              to="/student/simulator"
              className="apple-glass-pill px-4 py-2 text-xs text-purple-200 hover:text-white border-purple-500/30 flex items-center gap-2 shadow-lg"
            >
              <Gavel className="h-3.5 w-3.5 text-purple-400" />
              <span>Courtroom Simulator</span>
            </Link>
          </div>
        </div>

        {/* Search & Group Filter Toolbar */}
        <div className="apple-glass-card p-4 md:p-5 rounded-3xl border-white/10 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={directorySearch}
                onChange={(e) => setDirectorySearch(e.target.value)}
                placeholder="Search across all 16 law domains, statutes, or doctrines (e.g. Constitution, DPDP, RERA, IBC, GST, Tribunals)..."
                className="w-full apple-glass-input pl-10 pr-4 py-2.5 text-xs md:text-sm text-white placeholder-neutral-500 rounded-2xl border-white/15"
              />
            </div>
            {directorySearch && (
              <button
                type="button"
                onClick={() => setDirectorySearch("")}
                className="apple-glass-pill px-3.5 py-2 text-xs text-neutral-300 hover:text-white cursor-pointer self-start md:self-auto"
              >
                Clear Search
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {[
              { id: "all", label: `All ${domains.length} Domains` },
              ...DOMAIN_GROUP_META.map((g) => ({ id: g.id, label: g.label })),
            ].map((pill) => {
              const active = selectedGroupFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() =>
                    setSelectedGroupFilter(pill.id as "all" | LawDomainGroup)
                  }
                  className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-purple-600/40 text-purple-100 border border-purple-400/60 shadow-[0_0_14px_rgba(168,85,247,0.25)]"
                      : "text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/10"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Domain Grid */}
        {filteredGroups.length > 0 ? (
          <div className="space-y-10">
            {filteredGroups.map((group) => (
              <section key={group.id} className="space-y-4">
                <div className="border-b border-white/[0.08] pb-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                  <div>
                    <h2 className="font-serif text-lg md:text-xl font-bold text-white tracking-wide">
                      {group.label}
                    </h2>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-400 shrink-0">
                    {group.items.length}{" "}
                    {group.items.length === 1 ? "Section" : "Sections"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.items.map((dom) => {
                    const style = ACCENT_STYLES[dom.accent] || ACCENT_STYLES.purple;
                    const Icon = getDomainIcon(dom.id);
                    const prog = domainProgress[dom.id];

                    return (
                      <button
                        key={dom.id}
                        type="button"
                        onClick={() => openDomain(dom.id)}
                        className={`text-left group rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.75)] hover:-translate-y-1 relative overflow-hidden cursor-pointer ${style.card}`}
                      >
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 opacity-75 group-hover:opacity-100 transition-opacity ${style.topBar}`}
                        />

                        <div className="space-y-3.5 w-full">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className={`h-11 w-11 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform ${style.iconBox}`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex items-center gap-1.5">
                              {prog && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 font-bold">
                                  Best {prog.bestScore}/{prog.totalQuestions}
                                </span>
                              )}
                              <span
                                className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold tracking-wider ${style.badge}`}
                              >
                                {dom.mcq_count || 3}+ MCQs
                              </span>
                            </div>
                          </div>

                          <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-snug">
                            {dom.title}
                          </h3>

                          <p className="text-xs text-neutral-300 leading-relaxed font-light">
                            {dom.tagline}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {dom.statutes.slice(0, 4).map((st, idx) => (
                              <span
                                key={idx}
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${style.chip}`}
                              >
                                {st}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono font-bold w-full ${style.actionText}`}
                        >
                          <span>Enter {dom.short_label} Study</span>
                          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="apple-glass-card p-12 text-center space-y-3 rounded-3xl">
            <p className="text-sm text-neutral-300">
              No law domains matched &ldquo;{directorySearch}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setDirectorySearch("");
                setSelectedGroupFilter("all");
              }}
              className="apple-glass-pill px-4 py-2 text-xs text-purple-300 hover:text-white cursor-pointer"
            >
              Show All {domains.length} Domains
            </button>
          </div>
        )}
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // RENDER VIEW 2: DEDICATED DOMAIN STUDY WORKSPACE
  // ══════════════════════════════════════════════════════════════════════════
  const ActiveIcon = getDomainIcon(activeDomainId);
  const activeStyle =
    ACCENT_STYLES[activeDomainMeta.accent] || ACCENT_STYLES.purple;
  const isCriminal = activeDomainId === "criminal-law";
  const domainConcepts = domainBundle?.concepts || [];
  const domainGuides = domainBundle?.revision_guides || [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Workspace Header & Domain Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={backToDirectory}
              className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All 16 Law Domains</span>
            </button>
            <span className="text-neutral-600">/</span>
            <span
              className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border uppercase tracking-wider font-semibold ${activeStyle.badge}`}
            >
              {activeDomainMeta.group_label}
            </span>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div
              className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${activeStyle.iconBox}`}
            >
              <ActiveIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-wide">
                {activeDomainMeta.title}
              </h1>
              <p className="text-xs text-neutral-400 mt-0.5 max-w-2xl leading-relaxed">
                {activeDomainMeta.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Domain Switcher + Library Link */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <select
            aria-label="Switch Law Domain"
            value={activeDomainId}
            onChange={(e) => openDomain(e.target.value as LawDomainId)}
            className="apple-glass-input px-3.5 py-2 text-xs text-white bg-[#121118] border-white/15 rounded-xl cursor-pointer"
          >
            {domains.map((d) => (
              <option key={d.id} value={d.id}>
                Switch Section: {d.title}
              </option>
            ))}
          </select>

          {isCriminal && (
            <Link
              to="/student/library"
              className="apple-glass-pill px-3.5 py-2 text-xs text-neutral-200 hover:text-white flex items-center gap-2 shadow-lg"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>Browse Criminal Library</span>
            </Link>
          )}
        </div>
      </div>

      {/* 5 Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-1 text-xs">
        {[
          { id: "mcq", label: "MCQ Practice Quiz", icon: CheckCircle2 },
          {
            id: "explainer",
            label: isCriminal
              ? "Bare Act Explainer"
              : "Provision & Doctrine Explainer",
            icon: Sparkles,
          },
          { id: "daily_question", label: "Practice Factum Problem", icon: Clock },
          {
            id: "judgment_of_day",
            label: "Landmark Judgment",
            icon: Landmark,
          },
          {
            id: "examprep",
            label:
              activeDomainId === "law-structures"
                ? "Law Structures & Guides"
                : "Exam Revision Guides",
            icon: Layers,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as StudyTab)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-2xl font-medium transition-all whitespace-nowrap cursor-pointer ${
                active
                  ? "text-purple-100 border-b-2 border-purple-400 bg-purple-950/30 font-semibold shadow-[0_0_18px_rgba(168,85,247,0.2)]"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${
                  active ? "text-purple-300" : "text-neutral-400"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {loadingBundle && (
        <div className="apple-glass-card p-6 text-center text-xs font-mono text-purple-300 rounded-2xl animate-pulse">
          Loading {activeDomainMeta.title} study materials...
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 1: MCQ Practice Quiz */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "mcq" && (
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Top Controls: Filter Pills & Timer Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 apple-glass-card p-4 rounded-2xl border-white/10">
            <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
              {availableActFilters.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleTopicFilterChange(pill.id)}
                  className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedTopicFilter === pill.id
                      ? "bg-purple-600/40 text-purple-200 border border-purple-500/50 shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setTimerEnabled((prev) => !prev)}
                className={`apple-glass-pill px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                  timerEnabled
                    ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="Toggle 60-second exam countdown timer"
              >
                <Timer className="h-3.5 w-3.5" />
                <span>
                  {timerEnabled ? `Exam Timer: ${timeLeft}s` : "Enable Timer (60s)"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetQuiz}
                className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 cursor-pointer"
                title="Restart Quiz"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 shadow-2xl relative">
            {timerEnabled && !isAnswerSubmitted && !quizCompleted && (
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    timeLeft > 30
                      ? "bg-emerald-400"
                      : timeLeft > 10
                      ? "bg-amber-400"
                      : "bg-rose-500 animate-pulse"
                  }`}
                  style={{ width: `${(timeLeft / 60) * 100}%` }}
                />
              </div>
            )}

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                  {currentMcq ? currentMcq.act : activeDomainMeta.title}
                </span>
                <span className="text-xs text-neutral-400 font-mono hidden sm:inline">
                  Topic: {currentMcq?.topic}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {streak > 1 && (
                  <div className="flex items-center gap-1 text-xs font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    <Flame className="h-3.5 w-3.5 fill-amber-400" />
                    <span>{streak} Streak</span>
                  </div>
                )}
                <span className="text-xs font-mono text-purple-300 font-bold">
                  Score: {score} / {filteredMcqs.length}
                </span>
              </div>
            </div>

            {quizCompleted ? (
              <div className="text-center py-10 space-y-5">
                <div className="h-16 w-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 mx-auto">
                  <Award className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white font-display">
                    {activeDomainMeta.title} Quiz Complete!
                  </h2>
                  <p className="text-xs text-neutral-400">
                    You answered {score} out of {filteredMcqs.length} questions correctly (
                    {Math.round((score / (filteredMcqs.length || 1)) * 100)}% accuracy).
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="bg-white text-black hover:bg-neutral-200 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer shadow-md flex items-center gap-2"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retake Quiz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("examprep")}
                    className="apple-glass-pill px-5 py-2.5 text-xs text-purple-300 hover:text-white flex items-center gap-2 cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Review Revision Guides</span>
                  </button>
                </div>
              </div>
            ) : currentMcq ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                  <span>
                    Question {currentMcqIndex + 1} of {filteredMcqs.length}
                  </span>
                  <span className="text-neutral-400">Single Choice Correct</span>
                </div>

                <h2 className="text-base md:text-lg font-medium text-white leading-relaxed font-sans">
                  {currentMcq.question}
                </h2>

                <div className="space-y-3">
                  {currentMcq.options.map((opt, i) => {
                    const isSelected = selectedOption === i;
                    const isCorrect =
                      isAnswerSubmitted && i === currentMcq.correct_index;
                    const isWrong =
                      isAnswerSubmitted &&
                      isSelected &&
                      i !== currentMcq.correct_index;

                    return (
                      <div
                        key={i}
                        onClick={() => handleOptionSelect(i)}
                        className={`p-4 rounded-2xl border text-xs md:text-sm transition-all flex items-start gap-3.5 cursor-pointer ${
                          isCorrect
                            ? "bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-teal-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                            : isWrong
                            ? "bg-gradient-to-r from-rose-950/70 via-rose-900/40 to-red-950/60 border-rose-400/80 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                            : isSelected
                            ? "bg-gradient-to-r from-purple-950/70 via-purple-900/40 to-indigo-950/60 border-purple-400/80 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                            : "bg-white/[0.03] hover:bg-white/[0.07] border-white/10 hover:border-purple-400/40 text-neutral-200"
                        }`}
                      >
                        <span className="h-6 w-6 rounded-full border border-current flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 font-bold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="leading-relaxed flex-1">{opt}</span>
                        {isCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 self-center" />
                        )}
                        {isWrong && (
                          <XCircle className="h-5 w-5 text-rose-400 shrink-0 self-center" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {isAnswerSubmitted && (
                  <div className="p-5 rounded-2xl bg-purple-950/25 border border-purple-500/40 space-y-3 shadow-inner">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-purple-500/20 pb-2">
                      <span className="text-xs uppercase font-mono tracking-wider text-purple-300 font-bold flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4" />
                        <span>Statutory Ratio & Judicial Authority</span>
                      </span>
                      <span className="text-xs font-mono text-amber-300 font-bold">
                        {currentMcq.reference_section}
                      </span>
                    </div>

                    <p
                      className="text-xs md:text-sm text-neutral-100 leading-relaxed font-['Times_New_Roman',_Times,_serif]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      {currentMcq.explanation}
                    </p>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <div className="text-xs font-mono text-neutral-500">
                    {!isAnswerSubmitted && "Select an option and click Submit"}
                  </div>

                  <div>
                    {!isAnswerSubmitted ? (
                      <button
                        type="button"
                        onClick={handleSubmitAnswer}
                        disabled={selectedOption === null}
                        className="bg-white text-black hover:bg-neutral-200 disabled:opacity-40 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer shadow-md transition-all"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="bg-purple-600 text-white hover:bg-purple-500 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer shadow-md flex items-center gap-1.5 transition-all"
                      >
                        <span>
                          {currentMcqIndex < filteredMcqs.length - 1
                            ? "Next Question"
                            : "Complete Quiz"}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-xs text-neutral-400 space-y-2">
                <p>No questions found for the selected topic filter.</p>
                <button
                  type="button"
                  onClick={() => handleTopicFilterChange("all")}
                  className="apple-glass-pill px-3 py-1 text-xs text-purple-300 cursor-pointer"
                >
                  Show All Questions
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 2: Bare Act / Provision & Doctrine Explainer */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "explainer" && (
        <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 max-w-4xl mx-auto shadow-2xl">
          {isCriminal ? (
            <>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Bare Act Conceptual & Statutory Explainer
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Select or search any statutory provision from BNS, BNSS, BSA, or Special Acts to view its essential ingredients (Actus Reus & Mens Rea), plain-language interpretation, and courtroom application.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-purple-400" />
                  <span>Quick-Jump Essential Provisions:</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_CRIMINAL_EXPLAINERS.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        handleSearchCriminalExplainer(undefined, item.act, item.sec)
                      }
                      className={`apple-glass-pill px-3 py-1 text-xs transition-all cursor-pointer ${
                        explainerAct === item.act && explainerSection === item.sec
                          ? "bg-purple-500/30 border-purple-400 text-white"
                          : "text-neutral-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => handleSearchCriminalExplainer(e)}
                className="flex flex-col sm:flex-row gap-3 pt-2"
              >
                <select
                  value={explainerAct}
                  onChange={(e) => setExplainerAct(e.target.value)}
                  className="apple-glass-input px-3.5 py-2.5 text-xs text-white bg-[#121118] border-white/15 rounded-xl"
                >
                  <option value="BNS">BNS 2023 (Penal Code)</option>
                  <option value="BNSS">BNSS 2023 (Procedure & Bail)</option>
                  <option value="BSA">BSA 2023 (Evidence)</option>
                  <option value="POCSO">POCSO Act 2012</option>
                  <option value="NDPS">NDPS Act 1985</option>
                  <option value="PMLA">PMLA 2002</option>
                </select>

                <input
                  type="text"
                  placeholder="Section number (e.g. 103, 303, 35, 479, 63, 37)..."
                  value={explainerSection}
                  onChange={(e) => setExplainerSection(e.target.value)}
                  className="flex-1 apple-glass-input px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 rounded-xl font-mono border-white/15"
                />

                <button
                  type="submit"
                  disabled={loadingExplainer}
                  className="bg-white text-black hover:bg-neutral-200 px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-md shrink-0 transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {loadingExplainer ? "Analyzing..." : "Explain Section"}
                  </span>
                </button>
              </form>

              {criminalExplainerResult && (
                <div className="space-y-5 pt-4 border-t border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold uppercase">
                        {criminalExplainerResult.act_code} Provision Analysis
                      </span>
                      <h3
                        className="text-base md:text-lg font-bold text-white mt-1 font-['Times_New_Roman',_Times,_serif]"
                        style={{ fontFamily: "'Times New Roman', Times, serif" }}
                      >
                        Section {criminalExplainerResult.section_number}:{" "}
                        {criminalExplainerResult.heading}
                      </h3>
                    </div>

                    <Link
                      to="/student/library"
                      search={{
                        act: criminalExplainerResult.act_code
                          .toLowerCase()
                          .includes("bnss")
                          ? "bnss-2023"
                          : criminalExplainerResult.act_code
                              .toLowerCase()
                              .includes("bsa")
                          ? "bsa-2023"
                          : "bns-2023",
                        section: criminalExplainerResult.section_number,
                      }}
                      className="apple-glass-pill px-3 py-1.5 text-xs text-purple-300 hover:text-white flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                    >
                      <span>Open in Full Bare Act Library</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>

                  {criminalExplainerResult.bare_act_text && (
                    <div className="p-5 rounded-2xl bg-[#090710] border border-purple-500/20 space-y-2 shadow-inner">
                      <span className="text-[10px] uppercase font-mono text-purple-300/80 font-bold block">
                        Bare Act Statutory Text (Gazette of India):
                      </span>
                      <p
                        className="text-xs md:text-sm text-neutral-100 leading-relaxed font-['Times_New_Roman',_Times,_serif]"
                        style={{ fontFamily: "'Times New Roman', Times, serif" }}
                      >
                        {criminalExplainerResult.bare_act_text}
                      </p>
                    </div>
                  )}

                  <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-purple-900/20 to-indigo-950/30 border border-purple-500/40 text-xs md:text-sm text-purple-100 leading-relaxed space-y-2 shadow-sm">
                    <span className="text-[10px] uppercase font-mono text-purple-300 font-bold block tracking-wider">
                      Plain Language Conceptual Breakdown:
                    </span>
                    <p>{criminalExplainerResult.simple_explanation}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <span className="text-[10px] uppercase font-mono text-amber-300 font-bold block tracking-wider">
                      Essential Ingredients Required to Establish Offence / Procedure:
                    </span>
                    <div className="space-y-2.5">
                      {criminalExplainerResult.ingredients.map(
                        (ing: string, i: number) => (
                          <div
                            key={i}
                            className="text-xs text-neutral-200 flex items-start gap-2.5"
                          >
                            <span className="h-5 w-5 rounded-full bg-purple-500/25 border border-purple-400/50 text-purple-200 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5 font-bold shadow-[0_0_8px_rgba(168,85,247,0.3)]">
                              {i + 1}
                            </span>
                            <span className="leading-relaxed">{ing}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {criminalExplainerResult.punishment && (
                    <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-500/30 flex items-start gap-3 text-amber-100">
                      <Gavel className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-mono text-amber-300 font-bold block tracking-wider">
                          Prescribed Punishment & Courtroom Ramifications:
                        </span>
                        <p className="text-xs text-neutral-200">
                          {criminalExplainerResult.punishment}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <div>
                <h2 className="text-base font-semibold text-white">
                  {activeDomainMeta.title} — Provision & Doctrine Explainer
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Explore canonical provisions, constitutional articles, and foundational doctrines within {activeDomainMeta.title}. Select a highlighted topic or search any article, section, or principle below.
                </p>
              </div>

              {domainConcepts.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-purple-400" />
                    <span>Quick-Jump {activeDomainMeta.short_label} Doctrines:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {domainConcepts.map((c) => (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => {
                          setDomainConceptResult(c);
                          setConceptQuery(c.section_number);
                        }}
                        className={`apple-glass-pill px-3 py-1 text-xs transition-all cursor-pointer ${
                          domainConceptResult?.key === c.key
                            ? "bg-purple-500/30 border-purple-400 text-white"
                            : "text-neutral-300 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {c.section_number}: {c.heading.split(":")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form
                onSubmit={(e) => handleSearchDomainConcept(e)}
                className="flex flex-col sm:flex-row gap-3 pt-1"
              >
                <input
                  type="text"
                  placeholder={`Search section, article, or doctrine in ${activeDomainMeta.title}...`}
                  value={conceptQuery}
                  onChange={(e) => setConceptQuery(e.target.value)}
                  className="flex-1 apple-glass-input px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 rounded-xl font-mono border-white/15"
                />
                <button
                  type="submit"
                  disabled={loadingExplainer}
                  className="bg-white text-black hover:bg-neutral-200 px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-md shrink-0 transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {loadingExplainer ? "Analyzing..." : "Explain Provision"}
                  </span>
                </button>
              </form>

              {domainConceptResult && (
                <div className="space-y-5 pt-4 border-t border-white/10">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold uppercase">
                      {domainConceptResult.act_code} • Doctrinal Breakdown
                    </span>
                    <h3
                      className="text-base md:text-lg font-bold text-white mt-1 font-['Times_New_Roman',_Times,_serif]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      {domainConceptResult.section_number}:{" "}
                      {domainConceptResult.heading}
                    </h3>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#090710] border border-purple-500/20 space-y-2 shadow-inner">
                    <span className="text-[10px] uppercase font-mono text-purple-300/80 font-bold block">
                      Statutory / Canonical Principle Text:
                    </span>
                    <p
                      className="text-xs md:text-sm text-neutral-100 leading-relaxed font-['Times_New_Roman',_Times,_serif]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      {domainConceptResult.bare_act_text}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-purple-900/20 to-indigo-950/30 border border-purple-500/40 text-xs md:text-sm text-purple-100 leading-relaxed space-y-2 shadow-sm">
                    <span className="text-[10px] uppercase font-mono text-purple-300 font-bold block tracking-wider">
                      Plain Language Conceptual Breakdown:
                    </span>
                    <p>{domainConceptResult.simple_explanation}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <span className="text-[10px] uppercase font-mono text-amber-300 font-bold block tracking-wider">
                      Essential Elements, Legal Tests & Structural Rules:
                    </span>
                    <div className="space-y-2.5">
                      {domainConceptResult.ingredients.map((ing, i) => (
                        <div
                          key={i}
                          className="text-xs text-neutral-200 flex items-start gap-2.5"
                        >
                          <span className="h-5 w-5 rounded-full bg-purple-500/25 border border-purple-400/50 text-purple-200 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5 font-bold shadow-[0_0_8px_rgba(168,85,247,0.3)]">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {domainConceptResult.punishment && (
                    <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-500/30 flex items-start gap-3 text-amber-100">
                      <Gavel className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-mono text-amber-300 font-bold block tracking-wider">
                          Legal Consequences, Remedies & Enforcement Forum:
                        </span>
                        <p className="text-xs text-neutral-200">
                          {domainConceptResult.punishment}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 3: Practice Factum Problem */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "daily_question" && dailyQ && (
        <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 max-w-4xl mx-auto shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                {activeDomainMeta.short_label} Moot Court & Bar Problem • {dailyQ.date}
              </span>
            </div>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-300">
              {dailyQ.topic}
            </span>
          </div>

          <div
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-base md:text-lg text-amber-50 leading-relaxed font-['Times_New_Roman',_Times,_serif] shadow-inner"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {dailyQ.scenario}
          </div>

          <div className="space-y-3">
            {dailyQ.options.map((opt, i) => {
              const isSelected = dailySelectedOption === i;
              const isCorrect = dailySubmitted && i === dailyQ.correct_index;
              const isWrong =
                dailySubmitted && isSelected && i !== dailyQ.correct_index;

              return (
                <div
                  key={i}
                  onClick={() => !dailySubmitted && setDailySelectedOption(i)}
                  className={`p-4 rounded-2xl border text-xs md:text-sm transition-all flex items-start gap-3.5 cursor-pointer ${
                    isCorrect
                      ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-200"
                      : isWrong
                      ? "bg-rose-950/40 border-rose-500/60 text-rose-200"
                      : isSelected
                      ? "bg-purple-950/40 border-purple-400 text-white"
                      : "bg-white/[0.03] border-white/10 text-neutral-300 hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="h-6 w-6 rounded-full border border-current flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="leading-relaxed flex-1">{opt}</span>
                </div>
              );
            })}
          </div>

          {dailySubmitted && (
            <div className="p-5 rounded-2xl bg-purple-950/25 border border-purple-500/40 text-xs md:text-sm text-neutral-100 leading-relaxed space-y-2 shadow-inner">
              <span className="text-[10px] uppercase font-mono text-purple-300 font-bold block">
                Statutory Ratio & Judicial Principle ({dailyQ.applicable_section}):
              </span>
              <p
                className="font-['Times_New_Roman',_Times,_serif]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                {dailyQ.explanation}
              </p>
            </div>
          )}

          {!dailySubmitted && (
            <button
              type="button"
              onClick={() => {
                if (dailySelectedOption !== null) setDailySubmitted(true);
              }}
              disabled={dailySelectedOption === null}
              className="bg-white text-black hover:bg-neutral-200 disabled:opacity-40 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer shadow-md transition-all"
            >
              Verify Legal Answer
            </button>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 4: Landmark Judgment */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "judgment_of_day" && jotd && (
        <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 max-w-4xl mx-auto shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Landmark className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                {activeDomainMeta.title} • Landmark Precedent
              </span>
            </div>
            <span className="text-xs font-mono text-amber-300 font-bold">
              {jotd.citation}
            </span>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white font-serif">
              {jotd.case_name}
            </h2>
            <p className="text-xs font-mono text-neutral-400 mt-1">
              {jotd.bench} • Year: {jotd.date}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-xs md:text-sm text-neutral-200 leading-relaxed font-sans">
            <span className="text-[10px] uppercase font-mono text-neutral-400 font-bold block">
              Case Factual Matrix & Procedural Context:
            </span>
            <p>{jotd.summary}</p>
          </div>

          <div className="p-5 rounded-2xl bg-purple-950/25 border border-purple-500/30 space-y-2 text-xs md:text-sm text-purple-200 leading-relaxed font-sans">
            <span className="text-[10px] uppercase font-mono text-purple-300 font-bold block">
              Legal Principle & Ratio Decidendi:
            </span>
            <p
              className="font-['Times_New_Roman',_Times,_serif] text-neutral-100"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              {jotd.legal_significance}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-mono text-neutral-400">
              Linked Provisions:
            </span>
            {jotd.linked_sections.map((sec, i) => (
              <span
                key={i}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/10 text-neutral-200 border border-white/15 font-semibold"
              >
                {sec}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 5: Exam Prep Revision Guides & Law Structures */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "examprep" && (
        <div className="space-y-4 max-w-5xl mx-auto">
          <div className="apple-glass-card p-6 border-white/10">
            <h2 className="text-base font-semibold text-white">
              {activeDomainId === "law-structures"
                ? "Indian Judicial, Tribunal, ADR & Norm Structures"
                : `${activeDomainMeta.title} — Judicial & Law School Revision Guides`}
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              {isCriminal
                ? "High-yield comparative synthesis covering substantive criminal law shifts, bail procedural safeguards, digital evidence rules, and special legislation twin conditions."
                : activeDomainMeta.tagline}
            </p>
          </div>

          {isCriminal ? (
            <div className="grid grid-cols-1 gap-4">
              {/* Guide 1: BNS 2023 */}
              <div className="rounded-3xl bg-gradient-to-br from-[#260f3a]/85 via-[#180927]/90 to-[#0e0417]/95 border border-purple-500/40 hover:border-purple-400/80 p-6 space-y-4 shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-500 opacity-80" />
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => setExpandedGuide((prev) => (prev === 0 ? null : 0))}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-500/25 text-purple-200 border border-purple-400/40 font-bold tracking-wider shadow-sm inline-block">
                      Revision Module 1 • Substantive Penal Law
                    </span>
                    <h3 className="text-base font-bold text-white">
                      BNS 2023: Substantive Offence Overhaul & Landmark Shifts
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed font-light">
                      Community service as punishment, mob lynching (Sec 103(2)), organised crime (Sec 111), and replacement of colonial sedition (Sec 152).
                    </p>
                  </div>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 flex items-center justify-center text-purple-200 shrink-0 cursor-pointer"
                  >
                    {expandedGuide === 0 ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {expandedGuide === 0 && (
                  <div className="space-y-4 pt-4 border-t border-purple-500/20 text-xs text-neutral-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-purple-300 block font-mono text-[11px]">
                          1. Community Service (Section 4 & 303(2))
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Introduced as a formal statutory punishment for small, non-violent offences (e.g. theft under ₹5,000 for first-time offenders who restore the property; misconduct in public by a drunken person).
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-purple-300 block font-mono text-[11px]">
                          2. Mob Lynching & Hate Murders (Section 103(2))
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          When 5 or more persons acting in concert commit murder on grounds of race, caste, sex, place of birth, or belief, every member faces death or life imprisonment, closing the IPC statutory gap.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-purple-300 block font-mono text-[11px]">
                          3. Organised Crime & Petty Organised Crime (Sec 111 & 112)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Codifies syndicate kidnapping, extortion, contract killing, and cybercrimes previously handled under state special acts into the national substantive penal code.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-purple-300 block font-mono text-[11px]">
                          4. Repeal of Sedition & Act Endangering Sovereignty (Sec 152)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Colonial offence of Sedition (Sec 124A IPC) repealed. Replaced with narrow offences penalizing acts exciting secession, armed rebellion, or endangering the sovereignty and territorial integrity of India.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-amber-300">
                        Exam Tip: Highlight Section 358 BNS savings clause when answering retrospective questions!
                      </span>
                      <Link
                        to="/student/library"
                        search={{ act: "bns-2023" }}
                        className="apple-glass-pill px-3 py-1.5 text-xs text-purple-300 hover:text-white flex items-center gap-1 bg-purple-500/20 border-purple-400/40"
                      >
                        <span>Study BNS Chapters</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Guide 2: BNSS 2023 */}
              <div className="rounded-3xl bg-gradient-to-br from-[#2a1b0b]/85 via-[#1a1005]/90 to-[#0e0802]/95 border border-amber-500/40 hover:border-amber-400/80 p-6 space-y-4 shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600 opacity-80" />
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => setExpandedGuide((prev) => (prev === 1 ? null : 1))}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-amber-500/25 text-amber-200 border border-amber-400/40 font-bold tracking-wider shadow-sm inline-block">
                      Revision Module 2 • Criminal Procedure & Bail
                    </span>
                    <h3 className="text-base font-bold text-white">
                      BNSS 2023: Bail Categories & Undertrial Safeguards
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed font-light">
                      One-third detention rule for first-time undertrials (Sec 479), mandatory notice of appearance (Sec 35), and Zero FIR registration (Sec 173).
                    </p>
                  </div>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 flex items-center justify-center text-amber-200 shrink-0 cursor-pointer"
                  >
                    {expandedGuide === 1 ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {expandedGuide === 1 && (
                  <div className="space-y-4 pt-4 border-t border-amber-500/20 text-xs text-neutral-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-amber-300 block font-mono text-[11px]">
                          1. First-Time Undertrial Bail (Section 479(1))
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          First-time offenders are entitled to mandatory release on bond after undergoing one-third of the maximum sentence, compared to one-half for repeat offenders.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-amber-300 block font-mono text-[11px]">
                          2. Mandatory Notice of Appearance (Section 35(3))
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Police cannot arrest without prior recorded reasons for offences punishable up to 7 years; notice of appearance is mandatory (Arnesh Kumar codified).
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-amber-300 block font-mono text-[11px]">
                          3. Zero FIR & Electronic FIR (Section 173)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Cognizable offence reports can be lodged at any station irrespective of territorial jurisdiction; e-FIRs can be filed electronically and signed within 3 days.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-amber-300 block font-mono text-[11px]">
                          4. Forensic & Audio-Video Recording (Sec 176(3) & 105)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Mandatory forensic team visit for offences carrying ≥7 years imprisonment and audio-video recording of searches and seizures.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-amber-300">
                        Exam Tip: Section 479 applies retroactively to pending undertrials (Supreme Court SMW 4/2021).
                      </span>
                      <Link
                        to="/student/converters"
                        className="apple-glass-pill px-3 py-1.5 text-xs text-amber-300 hover:text-white flex items-center gap-1 bg-amber-500/20 border-amber-400/40"
                      >
                        <span>CrPC ↔ BNSS Matrix</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Guide 3: BSA 2023 */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0c2448]/85 via-[#071730]/90 to-[#030b18]/95 border border-sky-500/40 hover:border-sky-400/80 p-6 space-y-4 shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 opacity-80" />
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => setExpandedGuide((prev) => (prev === 2 ? null : 2))}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold tracking-wider shadow-sm inline-block">
                      Revision Module 3 • Evidence Law & Digital Proof
                    </span>
                    <h3 className="text-base font-bold text-white">
                      BSA 2023: Digital Evidence & Electronic Records Admissibility
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed font-light">
                      Mandatory certificate requirements (Sec 63), primary electronic records (Sec 57), and confession rules (Sec 22-24).
                    </p>
                  </div>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 flex items-center justify-center text-sky-200 shrink-0 cursor-pointer"
                  >
                    {expandedGuide === 2 ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {expandedGuide === 2 && (
                  <div className="space-y-4 pt-4 border-t border-sky-500/20 text-xs text-neutral-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-sky-300 block font-mono text-[11px]">
                          1. Section 63 Certificate (Superseding 65B IEA)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Secondary electronic records require a signed certificate verifying device custody and cryptographic hash authenticity.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-sky-300 block font-mono text-[11px]">
                          2. Electronic Originals as Primary Evidence (Section 57)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Video recordings, simultaneous digital creations, and multi-node electronic files are recognized as primary evidence.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-sky-300 block font-mono text-[11px]">
                          3. Police Confessions & Discovery (Sec 22-24)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Confessions to police remain inadmissible; only the narrow portion distinctly relating to a discovered fact is admissible.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-sky-300 block font-mono text-[11px]">
                          4. Burden of Proof & Presumptions (Sec 104 & 118)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Statutory dowry death and child abuse presumptions shift evidentiary rebuttal once foundation facts stand proved.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-amber-300">
                        Exam Tip: Contrast Sec. 63 BSA certificate with Sec. 65B Arjun Panditrao Khotkar ratio.
                      </span>
                      <Link
                        to="/student/library"
                        search={{ act: "bsa-2023" }}
                        className="apple-glass-pill px-3 py-1.5 text-xs text-sky-300 hover:text-white flex items-center gap-1 bg-sky-500/20 border-sky-400/40"
                      >
                        <span>Study BSA Sections</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Guide 4: Special Criminal Acts */}
              <div className="rounded-3xl bg-gradient-to-br from-[#092d24]/85 via-[#051e18]/90 to-[#020e0b]/95 border border-emerald-500/40 hover:border-emerald-400/80 p-6 space-y-4 shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-emerald-500 opacity-80" />
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => setExpandedGuide((prev) => (prev === 3 ? null : 3))}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/25 text-emerald-200 border border-emerald-400/40 font-bold tracking-wider shadow-sm inline-block">
                      Revision Module 4 • Special Criminal Legislation
                    </span>
                    <h3 className="text-base font-bold text-white">
                      Special Criminal Statutes: POCSO, NDPS & PMLA Rapid Matrix
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed font-light">
                      Bail restrictions, statutory twin conditions, reverse burden of proof, and special court procedures.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 flex items-center justify-center text-emerald-200 shrink-0 cursor-pointer"
                  >
                    {expandedGuide === 3 ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {expandedGuide === 3 && (
                  <div className="space-y-4 pt-4 border-t border-emerald-500/20 text-xs text-neutral-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-emerald-300 block font-mono text-[11px]">
                          1. NDPS Act Section 37 (Twin Conditions of Bail)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Commercial quantity bail requires hearing the Public Prosecutor plus Court satisfaction of non-guilt and non-recurrence.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-emerald-300 block font-mono text-[11px]">
                          2. POCSO Act Section 29 & 30 (Presumptions)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Special Court presumes culpable act and mental state once foundational facts are shown, placing rebuttal burden on accused.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-emerald-300 block font-mono text-[11px]">
                          3. PMLA Section 45 (Money Laundering Bail Bar)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Twin conditions upheld in Vijay Madanlal Choudhary; subsisting scheduled predicate offence is indispensable.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                        <strong className="text-emerald-300 block font-mono text-[11px]">
                          4. SC/ST Act Section 18/18A (Anticipatory Bail Bar)
                        </strong>
                        <p className="leading-relaxed text-neutral-300">
                          Section 482 BNSS does not apply unless FIR fails to disclose any prima facie atrocity offence (Prathvi Raj Chauhan).
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-amber-300">
                        Exam Tip: Always distinguish small, intermediate, and commercial quantity thresholds under NDPS.
                      </span>
                      <Link
                        to="/student/library"
                        className="apple-glass-pill px-3 py-1.5 text-xs text-emerald-300 hover:text-white flex items-center gap-1 bg-emerald-500/20 border-emerald-400/40"
                      >
                        <span>Explore Special Acts in Library</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {domainGuides.map((guide, gIdx) => {
                const gStyle =
                  ACCENT_STYLES[guide.accent] || ACCENT_STYLES.purple;
                const isOpen = expandedGuide === gIdx;

                return (
                  <div
                    key={gIdx}
                    className={`rounded-3xl border p-6 space-y-4 shadow-xl transition-all relative overflow-hidden ${gStyle.card}`}
                  >
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 opacity-80 ${gStyle.topBar}`}
                    />

                    <div
                      className="flex items-start justify-between cursor-pointer gap-4"
                      onClick={() =>
                        setExpandedGuide((prev) => (prev === gIdx ? null : gIdx))
                      }
                    >
                      <div className="space-y-1.5">
                        <span
                          className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold tracking-wider shadow-sm inline-block ${gStyle.badge}`}
                        >
                          {guide.badge}
                        </span>
                        <h3 className="text-base font-bold text-white">
                          {guide.title}
                        </h3>
                        <p className="text-xs text-neutral-300 leading-relaxed font-light">
                          {guide.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
                      >
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="space-y-4 pt-4 border-t border-white/10 text-xs text-neutral-200">
                        {/* Visual Structure Table (Rendered for Various Law Structures & institutional guides) */}
                        {guide.structure_tiers &&
                          guide.structure_tiers.length > 0 && (
                            <div className="rounded-2xl bg-black/50 border border-emerald-500/30 overflow-hidden">
                              <div className="px-4 py-2.5 bg-emerald-950/40 border-b border-emerald-500/20 flex items-center gap-2">
                                <GitBranch className="h-3.5 w-3.5 text-emerald-300" />
                                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-200">
                                  Institutional Hierarchy & Appellate Matrix
                                </span>
                              </div>
                              <div className="divide-y divide-white/[0.07]">
                                {guide.structure_tiers.map((tier, tIdx) => (
                                  <div
                                    key={tIdx}
                                    className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3.5 text-xs items-start"
                                  >
                                    <div className="md:col-span-2 font-mono font-bold text-emerald-300">
                                      {tier.tier}
                                    </div>
                                    <div className="md:col-span-3 font-semibold text-white">
                                      {tier.forum}
                                    </div>
                                    <div className="md:col-span-4 text-neutral-300 leading-relaxed">
                                      {tier.jurisdiction}
                                    </div>
                                    <div className="md:col-span-3 font-mono text-[11px] text-amber-300">
                                      Appeal → {tier.appeal_to}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {guide.cards.map((card, cIdx) => (
                            <div
                              key={cIdx}
                              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5"
                            >
                              <strong className="text-purple-200 block font-mono text-[11px]">
                                {card.heading}
                              </strong>
                              <p className="leading-relaxed text-neutral-300">
                                {card.body}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <span className="text-[11px] font-mono text-amber-300">
                            Exam Tip: {guide.exam_tip}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
