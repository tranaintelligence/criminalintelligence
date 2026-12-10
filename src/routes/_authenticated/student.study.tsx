import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { StudentWorkspaceBackdrop } from "@/components/StudentWorkspaceBackdrop";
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
  Shuffle,
  Copy,
  Check,
  Eye,
  EyeOff,
  CheckSquare,
  Square,
  Clapperboard,
  Brain,
} from "lucide-react";
import { StudyAnimatedStoryAcademy } from "@/components/StudyAnimatedStoryAcademy";
import { STUDY_CENTRE_ADVANCED_LESSONS, STUDY_CENTRE_LESSONS } from "@/lib/study-centre-lessons";
import { STUDY_CENTRE_DEEP_LESSONS } from "@/lib/study-centre-deep-lessons";
import { StudyTopicHub } from "@/components/study/StudyTopicHub";
import { toast } from "sonner";
import {
  SEED_ACTS,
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
  DomainJudgmentExtended,
  DomainProblemExtended,
  DomainMCQExtended,
  DomainSourceRef,
  STUDY_DOMAINS,
  DOMAIN_GROUP_META,
  DOMAIN_SOURCES_FALLBACK,
  resolveTopicSource,
  fetchStudyDomains,
  fetchDomainStudyBundle,
  fetchDomainConceptDetail,
  getDomainProgressMap,
  recordDomainQuizResult,
  getRevisionMasteredMap,
  toggleRevisionMastered,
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
          "Interactive 16-domain legal academic hub covering Criminal, Constitutional, Civil, Administrative, Family, Property, Jurisprudence, IP, Tax, Labour, Banking/IBC, Cyber & Privacy, International, Media, Health Law & Law Structures.",
      },
    ],
  }),
  component: StudentStudyPage,
});

type StudyTab =
  | "stories"
  | "mcq"
  | "lessons"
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
  const [sourcesExpanded, setSourcesExpanded] = useState(false);
  const [domainProgress, setDomainProgress] = useState<
    Record<string, DomainProgressEntry>
  >({});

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

  // Interactive MCQ State
  const [allMcqs, setAllMcqs] = useState<DomainMCQExtended[]>([]);
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>("all");
  const [currentMcqIndex, setCurrentMcqIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [answerHistory, setAnswerHistory] = useState<
    Record<number, "correct" | "wrong">
  >({});
  const [showMcqHint, setShowMcqHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Timer Mode State (60s countdown)
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Multi-Problem Practice State
  const [dailyQuestions, setDailyQuestions] = useState<DomainProblemExtended[]>(
    []
  );
  const [activeProblemIdx, setActiveProblemIdx] = useState(0);
  const [dailySelectedOption, setDailySelectedOption] = useState<number | null>(
    null
  );
  const [dailySubmitted, setDailySubmitted] = useState(false);
  const [showProblemHint, setShowProblemHint] = useState(false);

  // Multi-Judgment Explorer State
  const [judgmentsList, setJudgmentsList] = useState<DomainJudgmentExtended[]>(
    []
  );
  const [activeJudgmentIdx, setActiveJudgmentIdx] = useState(0);

  // Explainer & Interactive Ingredient Checklist State
  const [explainerAct, setExplainerAct] = useState("BNS");
  const [explainerSection, setExplainerSection] = useState("303");
  const [criminalExplainerResult, setCriminalExplainerResult] = useState<any>(
    null
  );
  const [conceptQuery, setConceptQuery] = useState("");
  const [domainConceptResult, setDomainConceptResult] =
    useState<DomainConceptDetail | null>(null);
  const [loadingExplainer, setLoadingExplainer] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [copiedExplainerRef, setCopiedExplainerRef] = useState(false);

  // Revision Guides Interactive Recall & Mastery State
  const [expandedGuide, setExpandedGuide] = useState<number | null>(0);
  const [recallMode, setRecallMode] = useState(false);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>(
    {}
  );
  const [masteredMap, setMasteredMap] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (
      activeTabParam &&
      ["stories", "mcq", "lessons", "explainer", "daily_question", "judgment_of_day", "examprep"].includes(
        activeTabParam
      )
    ) {
      setActiveTab(activeTabParam);
    }
  }, [activeTabParam]);

  useEffect(() => {
    setDomainProgress(getDomainProgressMap());
    setMasteredMap(getRevisionMasteredMap());
    fetchStudyDomains().then((list) => {
      if (list.length > 0) setDomains(list);
    });
  }, []);

  // Load full interactive domain workspace bundle
  useEffect(() => {
    if (!activeDomainId) return;

    let cancelled = false;
    async function loadDomainWorkspace(domainId: LawDomainId) {
      setLoadingBundle(true);
      setSelectedTopicFilter("all");
      setCurrentMcqIndex(0);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setAnswerHistory({});
      setShowMcqHint(false);
      setScore(0);
      setStreak(0);
      setQuizCompleted(false);
      setActiveProblemIdx(0);
      setDailySelectedOption(null);
      setDailySubmitted(false);
      setShowProblemHint(false);
      setActiveJudgmentIdx(0);
      setCheckedIngredients([]);
      setExpandedGuide(0);
      setRevealedCards({});
      setConceptQuery("");

      try {
        const bundle = await fetchDomainStudyBundle(domainId);
        if (cancelled) return;
        setDomainBundle(bundle);
        setAllMcqs(bundle.mcqs || []);
        const dqList =
          bundle.daily_questions && bundle.daily_questions.length > 0
            ? bundle.daily_questions
            : bundle.daily_question
              ? [bundle.daily_question]
              : [];
        setDailyQuestions(dqList);

        const jList =
          bundle.judgments && bundle.judgments.length > 0
            ? bundle.judgments
            : bundle.judgment
              ? [bundle.judgment]
              : [];
        setJudgmentsList(jList);

        if (domainId === "criminal-law") {
          const [qList, dqSingle, jSingle, defaultDetail] = await Promise.all([
            fetchStudyMCQs(),
            fetchDailyLegalQuestion(),
            fetchJudgmentOfTheDay(),
            fetchSectionDetail("BNS", "303"),
          ]);
          if (cancelled) return;
          if (qList.length > (bundle.mcqs?.length || 0)) {
            setAllMcqs(qList);
          }
          if (dqList.length === 0 && dqSingle) setDailyQuestions([dqSingle]);
          if (jList.length === 0 && jSingle) setJudgmentsList([jSingle]);
          setCriminalExplainerResult(defaultDetail);
          setExplainerAct("BNS");
          setExplainerSection("303");
          setDomainConceptResult(null);
        } else {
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

  const domainSources: DomainSourceRef[] = useMemo(() => {
    if (!activeDomainId) return [];
    if (domainBundle?.sources && domainBundle.sources.length > 0) {
      return domainBundle.sources;
    }
    if (activeDomainMeta?.sources && activeDomainMeta.sources.length > 0) {
      return activeDomainMeta.sources;
    }
    return DOMAIN_SOURCES_FALLBACK[activeDomainId] || [];
  }, [activeDomainId, domainBundle, activeDomainMeta]);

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

  const filteredMcqs = useMemo(() => {
    if (selectedTopicFilter === "all") return allMcqs;
    return allMcqs.filter((m) =>
      m.act.toUpperCase().includes(selectedTopicFilter.toUpperCase())
    );
  }, [allMcqs, selectedTopicFilter]);

  const currentMcq = filteredMcqs[currentMcqIndex];
  const dailyQ = dailyQuestions[activeProblemIdx] || null;
  const activeJudgment = judgmentsList[activeJudgmentIdx] || null;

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
    setAnswerHistory((prev) => ({ ...prev, [currentMcqIndex]: "wrong" }));
    setStreak(0);
    toast.error("Time expired! Answer submitted automatically.");
  }

  function handleShuffleMcqs() {
    setAllMcqs((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j]!, copy[i]!];
      }
      return copy;
    });
    handleResetQuiz();
    toast.success("Quiz questions shuffled!");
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
    setCheckedIngredients([]);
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
    setCheckedIngredients([]);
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

  function toggleIngredientCheck(index: number) {
    setCheckedIngredients((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }

  function handleCopyExplainer(textToCopy: string) {
    navigator.clipboard.writeText(textToCopy);
    setCopiedExplainerRef(true);
    toast.success("Statutory citation copied to clipboard!");
    setTimeout(() => setCopiedExplainerRef(false), 1800);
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
      setAnswerHistory((prev) => ({ ...prev, [currentMcqIndex]: "correct" }));
      toast.success("Correct answer! Statutory ratio displayed.");
      if (activeDomainId && currentMcqIndex === filteredMcqs.length - 1) {
        setDomainProgress(
          recordDomainQuizResult(activeDomainId, nextScore, filteredMcqs.length)
        );
      }
    } else {
      setStreak(0);
      setAnswerHistory((prev) => ({ ...prev, [currentMcqIndex]: "wrong" }));
      toast.error("Incorrect choice. Review statutory ratio below.");
      if (activeDomainId && currentMcqIndex === filteredMcqs.length - 1) {
        setDomainProgress(
          recordDomainQuizResult(activeDomainId, score, filteredMcqs.length)
        );
      }
    }
  }

  function handleNextQuestion() {
    setShowMcqHint(false);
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
    setAnswerHistory({});
    setShowMcqHint(false);
    setScore(0);
    setStreak(0);
    setQuizCompleted(false);
    setTimeLeft(60);
  }

  function handleTopicFilterChange(topic: string) {
    setSelectedTopicFilter(topic);
    handleResetQuiz();
  }

  function handleToggleMastery(cardKey: string) {
    if (!activeDomainId) return;
    setMasteredMap(toggleRevisionMastered(activeDomainId, cardKey));
  }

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
    const lastPracticedDomain = Object.entries(domainProgress)
      .sort(
        ([, a], [, b]) =>
          new Date(b.lastPracticedAt).getTime() -
          new Date(a.lastPracticedAt).getTime()
      )
      .map(([domainId]) => domains.find((domain) => domain.id === domainId))
      .find((domain): domain is LawDomainMeta => Boolean(domain));
    const continueDomain = lastPracticedDomain || domains[0];
    const continueProgress = continueDomain
      ? domainProgress[continueDomain.id]
      : undefined;

    return (
      <div className="relative isolate space-y-6 md:space-y-8 max-w-7xl mx-auto pb-12 md:pb-16">
        <StudentWorkspaceBackdrop scene="study" />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-5 border-b border-white/10 pb-5 md:pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.25)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-wide">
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
            <p className="text-xs sm:text-sm text-neutral-300 max-w-3xl leading-relaxed font-light">
              Select any legal discipline below to practice interactive MCQ quizzes, check statutory element checklists, solve multi-scenario moot problems, explore expanded Supreme Court precedents, and review active-recall revision guides with official statutory sources.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              to="/student/library"
              className="apple-glass-pill min-h-11 px-3.5 sm:px-4 py-2 text-xs text-amber-200 hover:text-white border-amber-500/30 flex items-center justify-center sm:justify-start gap-2"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>Multi-Domain Law Library</span>
            </Link>
            <Link
              to="/student/simulator"
              className="apple-glass-pill min-h-11 px-3.5 sm:px-4 py-2 text-xs text-purple-200 hover:text-white border-purple-500/30 flex items-center justify-center sm:justify-start gap-2"
            >
              <Gavel className="h-3.5 w-3.5 text-purple-400" />
              <span>Courtroom Simulator</span>
            </Link>
          </div>
        </div>

        {continueDomain && (
          <button
            type="button"
            onClick={() => openDomain(continueDomain.id)}
            className="group w-full rounded-2xl border border-emerald-300/20 bg-gradient-to-r from-emerald-950/55 via-[#111a19] to-[#14131b] p-4 sm:p-5 text-left transition-colors hover:border-emerald-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-emerald-200/75">
                    {lastPracticedDomain ? "Continue studying" : "Start your first session"}
                  </p>
                  <h2 className="mt-1 truncate text-base sm:text-lg font-semibold text-white">
                    {continueDomain.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-300">
                    {continueProgress
                      ? `Best score ${continueProgress.bestScore} of ${continueProgress.totalQuestions}. Jump back into this subject.`
                      : continueDomain.tagline}
                  </p>
                </div>
              </div>
              <span className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-300 px-4 py-2 text-xs font-semibold text-[#08110f] transition-colors group-hover:bg-emerald-200 sm:w-auto">
                {lastPracticedDomain ? "Continue" : "Start studying"}
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        )}

        {/* Search & Group Filter Toolbar */}
        <div className="apple-glass-card p-3.5 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl border-white/10 space-y-3.5 md:space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={directorySearch}
                onChange={(e) => setDirectorySearch(e.target.value)}
                placeholder="Search across all 16 law domains, statutes, or doctrines (e.g. Constitution, DPDP, RERA, IBC, GST, Tribunals)..."
                className="w-full min-h-11 apple-glass-input pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 rounded-xl sm:rounded-2xl border-white/15"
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

          <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                  className={`min-h-10 px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${active
                    ? "bg-purple-500/20 text-purple-100 border border-purple-300/40"
                    : "text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/10"
                    }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Subject Story & Active Recall Callout Strip */}
          <div className="rounded-2xl bg-purple-950/25 border border-purple-300/20 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/40 flex items-center justify-center text-fuchsia-300 shrink-0">
                <Clapperboard className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs md:text-sm font-semibold text-white flex flex-wrap items-center gap-2">
                  <span>Full-Subject Interactive Animated Story Academy &amp; Recall</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    All 16 Domains • 64 Story Modules
                  </span>
                </div>
                <p className="text-[11px] md:text-xs text-neutral-300 mt-0.5">
                  Select any subject below or launch Criminal / Constitutional / Civil / Corporate animated stories with built-in Blur-to-Test formulas &amp; scenario recall checkpoints.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate({
                  to: "/student/study",
                  search: { domain: "criminal-law", tab: "stories" },
                })
              }
              className="min-h-11 rounded-xl bg-white text-black hover:bg-neutral-200 px-4 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer w-full sm:w-auto self-stretch sm:self-auto"
            >
              <Brain className="h-3.5 w-3.5" />
              <span>Start Story Mode</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Grouped Domain Grid */}
        {filteredGroups.length > 0 ? (
          <div className="space-y-8 md:space-y-10">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
                  {group.items.map((dom) => {
                    const style =
                      ACCENT_STYLES[dom.accent] || ACCENT_STYLES.purple;
                    const Icon = getDomainIcon(dom.id);
                    const prog = domainProgress[dom.id];

                    return (
                      <button
                        key={dom.id}
                        type="button"
                        onClick={() => openDomain(dom.id)}
                        className="text-left group min-h-[17rem] rounded-2xl border border-white/10 bg-[#111218]/95 p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:border-white/20 hover:bg-[#151720] hover:-translate-y-0.5 relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70"
                      >
                        <div
                          className={`absolute top-0 left-0 right-0 h-0.5 opacity-65 group-hover:opacity-100 transition-opacity ${style.topBar}`}
                        />

                        <div className="space-y-3.5 w-full">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className={`h-10 w-10 rounded-xl border flex items-center justify-center ${style.iconBox}`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span
                                className={`text-[9px] sm:text-[10px] font-mono px-2 py-1 rounded-full border font-bold tracking-wide ${style.badge}`}
                              >
                                {dom.mcq_count || 3}+ MCQs · 3+ Cases
                              </span>
                            </div>
                          </div>

                          <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-snug mt-3">
                            {dom.title}
                          </h3>

                          <p className="text-xs text-neutral-300 leading-relaxed font-light mt-2 line-clamp-3">
                            {dom.tagline}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-3">
                            {dom.statutes.slice(0, 3).map((st, idx) => (
                              <span
                                key={idx}
                                className={`text-[9px] sm:text-[10px] font-mono px-2 py-1 rounded-lg border ${style.chip}`}
                              >
                                {st}
                              </span>
                            ))}
                          </div>

                          {prog && (
                            <div className="pt-2">
                              <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] font-mono text-neutral-400">
                                <span>Best quiz score</span>
                                <span className="text-emerald-200">
                                  {prog.bestScore}/{prog.totalQuestions}
                                </span>
                              </div>
                              <div
                                role="progressbar"
                                aria-label={`${dom.title} best quiz score`}
                                aria-valuemin={0}
                                aria-valuemax={prog.totalQuestions}
                                aria-valuenow={prog.bestScore}
                                className="h-1.5 overflow-hidden rounded-full bg-white/10"
                              >
                                <div
                                  className="h-full rounded-full bg-emerald-400/80"
                                  style={{
                                    width: `${prog.totalQuestions > 0 ? Math.min(100, (prog.bestScore / prog.totalQuestions) * 100) : 0}%`,
                                  }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div
                          className={`mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono font-bold w-full ${style.actionText}`}
                        >
                          <span className="truncate">Open {dom.short_label}</span>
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
  // RENDER VIEW 2: DEDICATED LIVELY DOMAIN STUDY WORKSPACE
  // ══════════════════════════════════════════════════════════════════════════
  const ActiveIcon = getDomainIcon(activeDomainId);
  const activeStyle =
    ACCENT_STYLES[activeDomainMeta.accent] || ACCENT_STYLES.purple;
  const isCriminal = activeDomainId === "criminal-law";
  const domainConcepts = domainBundle?.concepts || [];
  const domainGuides = domainBundle?.revision_guides || [];
  const masteredForDomain = masteredMap[activeDomainId] || [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Workspace Header & Domain Switcher */}
      <div className="space-y-4 border-b border-white/10 pb-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${activeStyle.iconBox}`}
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

            <Link
              to="/student/library"
              search={isCriminal ? {} : { folder: activeDomainId }}
              className="apple-glass-pill px-3.5 py-2 text-xs text-neutral-200 hover:text-white flex items-center gap-2 shadow-lg border-amber-500/30"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>
                {isCriminal
                  ? "Open Criminal Law Folder"
                  : `Open ${activeDomainMeta.short_label} Library Folder`}
              </span>
            </Link>
          </div>
        </div>

        {/* Authoritative Sources Attribution Strip */}
        {domainSources.length > 0 && (
          <div className="rounded-2xl bg-black/30 border border-white/10 p-2.5 sm:p-3 text-xs">
            <button
              type="button"
              onClick={() => setSourcesExpanded((expanded) => !expanded)}
              aria-expanded={sourcesExpanded}
              className="flex min-h-10 w-full items-center justify-between gap-3 rounded-xl px-2 text-left hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
            >
              <span className="min-w-0 flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-emerald-200">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="truncate">Sources and authorities</span>
                <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-neutral-300">
                  {domainSources.length}
                </span>
              </span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${sourcesExpanded ? "rotate-180" : ""}`} />
            </button>
            {sourcesExpanded && (
              <div className="flex flex-wrap gap-2 px-2 pb-2 pt-2">
                {domainSources.map((src, sIdx) => (
                  <a
                    key={sIdx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 max-w-full items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] sm:text-[11px] font-mono text-neutral-200 transition-colors hover:border-emerald-400/40 hover:bg-emerald-950/30 hover:text-emerald-100 sm:max-w-sm"
                  >
                    <span className="min-w-0 truncate">{src.label}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-emerald-400" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5 Interactive Tab Navigation */}
      <div role="group" aria-label={`${activeDomainMeta.title} study sections`} className="-mx-4 grid grid-cols-2 gap-1.5 border-b border-white/10 px-4 pb-2 text-xs sm:mx-0 sm:flex sm:items-center sm:gap-2 sm:overflow-x-auto sm:px-0 sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden">
        {[
          {
            id: "lessons",
            label: "Detailed Law Lessons",
            compactLabel: "Lessons",
            icon: BookOpen,
          },
          {
            id: "stories",
            label: "Animated Story & Recall (4 Ch.)",
            compactLabel: "Stories",
            icon: Clapperboard,
          },
          {
            id: "mcq",
            label: `MCQ Practice Quiz (${allMcqs.length})`,
            compactLabel: `Quiz (${allMcqs.length})`,
            icon: CheckCircle2,
          },
          {
            id: "explainer",
            label: isCriminal
              ? "Bare Act Explainer"
              : "Provision & Doctrine Explainer",
            compactLabel: "Explainer",
            icon: Sparkles,
          },
          {
            id: "daily_question",
            label: `Practice Factum Problem (${dailyQuestions.length || 1})`,
            compactLabel: "Practice",
            icon: Clock,
          },
          {
            id: "judgment_of_day",
            label: `Landmark Judgments (${judgmentsList.length || 1})`,
            compactLabel: "Cases",
            icon: Landmark,
          },
          {
            id: "examprep",
            label:
              activeDomainId === "law-structures"
                ? "Law Structures & Guides"
                : "Exam Revision Guides",
            compactLabel: "Revision",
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
              aria-pressed={active}
              className={`flex min-h-11 w-full items-center justify-start gap-2 rounded-xl border px-3 sm:w-auto sm:shrink-0 sm:justify-center sm:px-4 py-2 font-medium transition-colors whitespace-nowrap cursor-pointer ${active
                ? "text-purple-100 border-purple-300/40 bg-purple-500/15 font-semibold"
                : "text-neutral-400 border-transparent hover:text-white hover:bg-white/[0.04]"
                }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${active ? "text-purple-300" : "text-neutral-400"
                  }`}
              />
              <span className="sm:hidden">{tab.compactLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {loadingBundle && (
        <div className="apple-glass-card p-6 text-center text-xs font-mono text-purple-300 rounded-2xl animate-pulse">
          Loading interactive {activeDomainMeta.title} workspace...
        </div>
      )}

      {!loadingBundle && activeTab === "stories" && activeDomainId && (
        <StudyAnimatedStoryAcademy domainId={activeDomainId} />
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 1: Lively MCQ Practice Quiz */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "mcq" && (
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 apple-glass-card p-4 rounded-2xl border-white/10">
            <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
              {availableActFilters.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleTopicFilterChange(pill.id)}
                  className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all cursor-pointer ${selectedTopicFilter === pill.id
                    ? "bg-purple-600/40 text-purple-200 border border-purple-500/50 shadow-sm"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleShuffleMcqs}
                className="apple-glass-pill px-3 py-1.5 text-xs text-purple-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                title="Shuffle Question Order"
              >
                <Shuffle className="h-3 w-3" />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                onClick={() => setTimerEnabled((prev) => !prev)}
                className={`apple-glass-pill px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer transition-all ${timerEnabled
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  : "text-neutral-400 hover:text-white"
                  }`}
                title="Toggle 60-second exam countdown timer"
              >
                <Timer className="h-3.5 w-3.5" />
                <span>
                  {timerEnabled ? `${timeLeft}s` : "Timer (60s)"}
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
            {/* Interactive Progress Stepper Dots */}
            {filteredMcqs.length > 0 && !quizCompleted && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {filteredMcqs.map((_, idx) => {
                    const status = answerHistory[idx];
                    const isCurr = idx === currentMcqIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentMcqIndex(idx);
                          setSelectedOption(null);
                          setIsAnswerSubmitted(Boolean(answerHistory[idx]));
                          setShowMcqHint(false);
                        }}
                        className={`h-6 px-2.5 rounded-full text-[10px] font-mono font-bold transition-all cursor-pointer border ${status === "correct"
                          ? "bg-emerald-500/25 border-emerald-400 text-emerald-200"
                          : status === "wrong"
                            ? "bg-rose-500/25 border-rose-400 text-rose-200"
                            : isCurr
                              ? "bg-purple-500 text-white border-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                              : "bg-white/[0.04] border-white/15 text-neutral-400 hover:text-white"
                          }`}
                      >
                        Q{idx + 1}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono text-neutral-400">
                  {Math.round(
                    ((currentMcqIndex + (isAnswerSubmitted ? 1 : 0)) /
                      (filteredMcqs.length || 1)) *
                    100
                  )}
                  % Session Progress
                </span>
              </div>
            )}

            {timerEnabled && !isAnswerSubmitted && !quizCompleted && (
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${timeLeft > 30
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

              <div className="flex items-center gap-3">
                {streak >= 2 && (
                  <div className="flex items-center gap-1 text-xs font-mono text-amber-400 font-bold bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30 animate-pulse">
                    <Flame className="h-3.5 w-3.5 fill-amber-400" />
                    <span>{streak} Streak!</span>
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
                    onClick={() => setActiveTab("judgment_of_day")}
                    className="apple-glass-pill px-5 py-2.5 text-xs text-amber-300 hover:text-white flex items-center gap-2 cursor-pointer"
                  >
                    <Landmark className="h-3.5 w-3.5" />
                    <span>Study {judgmentsList.length} Landmark Judgments</span>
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
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-500">
                  <span>
                    Question {currentMcqIndex + 1} of {filteredMcqs.length}
                  </span>
                  {!isAnswerSubmitted && (
                    <button
                      type="button"
                      onClick={() => setShowMcqHint((prev) => !prev)}
                      className="text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer text-[11px]"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      <span>
                        {showMcqHint ? "Hide Statutory Clue" : "Need a Statutory Clue?"}
                      </span>
                    </button>
                  )}
                </div>

                {showMcqHint && !isAnswerSubmitted && (
                  <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/35 text-xs text-amber-200 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>
                      Focus Clue: Review principles under{" "}
                      <strong>{currentMcq.reference_section}</strong> (Topic:{" "}
                      {currentMcq.topic}).
                    </span>
                  </div>
                )}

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
                        className={`p-4 rounded-2xl border text-xs md:text-sm transition-all flex items-start gap-3.5 cursor-pointer ${isCorrect
                          ? "bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-teal-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                          : isWrong
                            ? "bg-gradient-to-r from-rose-950/70 via-rose-900/40 to-red-950/60 border-rose-400/80 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                            : isSelected
                              ? "bg-gradient-to-r from-purple-950/70 via-purple-900/40 to-indigo-950/60 border-purple-400/80 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-[1.01]"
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

                    {(currentMcq.source_url || domainSources[0]) && (
                      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-400">
                        <span>Source Authority:</span>
                        <a
                          href={currentMcq.source_url || domainSources[0]?.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-300 hover:underline flex items-center gap-1"
                        >
                          <span>
                            {currentMcq.source_label || domainSources[0]?.label}
                          </span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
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

      {!loadingBundle && activeTab === "lessons" && activeDomainId && (
        <section className="mx-auto max-w-5xl space-y-5" aria-labelledby="study-lessons-heading">
          <header className="apple-glass-card rounded-2xl border border-purple-400/20 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-purple-300/20 bg-purple-500/10 p-2 text-purple-200"><BookOpen className="h-5 w-5" /></div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-purple-300">Classroom Notes • {activeDomainMeta.title}</p>
                <h2 id="study-lessons-heading" className="mt-1 text-lg font-semibold text-white">Detailed lessons for law students</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{STUDY_CENTRE_LESSONS[activeDomainId].introduction}</p>
                <p className="mt-2 text-xs text-neutral-400">Work through each topic by identifying the legal rule, matching facts to its elements, considering the strongest counterargument, and stating the available remedy. Use the linked sources to verify the primary text.</p>
              </div>
            </div>
          </header>

          <StudyTopicHub domainId={activeDomainId} title={activeDomainMeta.title} judgments={judgmentsList} />

          <div className="space-y-3">
            {[...STUDY_CENTRE_LESSONS[activeDomainId].lessons, ...STUDY_CENTRE_ADVANCED_LESSONS[activeDomainId], ...STUDY_CENTRE_DEEP_LESSONS[activeDomainId]].map((lesson, lessonIdx) => (
              <details key={lesson.topic} open={lessonIdx === 0} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#100d16]/90 shadow-lg shadow-black/20 open:border-purple-400/30">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-xs font-semibold text-purple-200">{lessonIdx + 1}</span><span className="font-medium text-white">{lesson.topic}</span></span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4 sm:px-5">
                  <div>
                    <h3 className="text-[10px] font-mono uppercase tracking-wider text-purple-300">Core explanation</h3>
                    <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.explanation}</p>
                  </div>
                  <div className="rounded-xl border border-sky-400/15 bg-sky-950/20 p-4">
                    <h3 className="text-[10px] font-mono uppercase tracking-wider text-sky-200">How to apply it to a problem</h3>
                    <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.application}</p>
                  </div>
                  {lesson.workedExample && (
                    <div className="rounded-xl border border-indigo-400/15 bg-indigo-950/20 p-4">
                      <h3 className="text-[10px] font-mono uppercase tracking-wider text-indigo-200">Worked hypothetical</h3>
                      <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.workedExample}</p>
                    </div>
                  )}
                  {lesson.keyDistinction && (
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <h3 className="text-[10px] font-mono uppercase tracking-wider text-neutral-300">Key distinction</h3>
                      <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.keyDistinction}</p>
                    </div>
                  )}
                  <div className="rounded-xl border border-amber-400/15 bg-amber-950/15 p-4">
                    <h3 className="text-[10px] font-mono uppercase tracking-wider text-amber-200">Exam focus</h3>
                    <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.examFocus}</p>
                  </div>
                  {lesson.selfCheck && (
                    <div className="rounded-xl border border-emerald-400/15 bg-emerald-950/15 p-4">
                      <h3 className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Check your understanding</h3>
                      <p className="mt-1.5 text-sm leading-7 text-neutral-200">{lesson.selfCheck}</p>
                    </div>
                  )}
                  {domainSources.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {domainSources.slice(0, 3).map((source) => (
                        <a key={`${lesson.topic}-${source.url}`} href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-emerald-400/15 bg-emerald-950/15 px-3 py-1.5 text-[10px] text-emerald-200 hover:border-emerald-300/40 hover:text-white">
                          <span>{source.label}</span><ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-neutral-400">These notes are for legal education and issue-spotting practice. Statutes, rules, and commencement provisions may change; confirm the current primary text and applicable jurisdiction before relying on a proposition.</p>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 2: Interactive Bare Act / Provision & Doctrine Explainer */}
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
                  Select or search any statutory provision from BNS, BNSS, BSA, or Special Acts, tick off essential ingredients interactively, and verify official Gazette sources.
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
                      className={`apple-glass-pill px-3 py-1 text-xs transition-all cursor-pointer ${explainerAct === item.act && explainerSection === item.sec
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

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyExplainer(
                            `Section ${criminalExplainerResult.section_number}, ${criminalExplainerResult.act_code} (${criminalExplainerResult.heading})`
                          )
                        }
                        className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedExplainerRef ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedExplainerRef ? "Copied" : "Copy Cite"}</span>
                      </button>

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
                        className="apple-glass-pill px-3 py-1.5 text-xs text-purple-300 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        <span>Full Library Section</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  {criminalExplainerResult.bare_act_text && (
                    <div className="p-5 rounded-2xl bg-[#090710] border border-purple-500/20 space-y-2.5 shadow-inner">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] uppercase font-mono text-purple-300/80 font-bold">
                          Bare Act Statutory Text (Gazette of India):
                        </span>
                        <a
                          href={
                            criminalExplainerResult.source_url ||
                            SEED_ACTS.find(
                              (a) =>
                                a.code.toUpperCase() ===
                                (criminalExplainerResult.act_code || "BNS").toUpperCase()
                            )?.official_url ||
                            "https://www.indiacode.nic.in/handle/123456789/21808"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono text-emerald-300 hover:underline flex items-center gap-1"
                        >
                          <span>
                            Source: India Code ({criminalExplainerResult.act_code || "BNS"} Official Text)
                          </span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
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

                  {/* Interactive Essential Ingredients Checklist */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono text-amber-300 font-bold tracking-wider">
                        Interactive Element Verification Checklist:
                      </span>
                      <span className="text-[10px] font-mono text-emerald-300">
                        {checkedIngredients.length} /{" "}
                        {criminalExplainerResult.ingredients.length} Checked
                      </span>
                    </div>
                    <div className="space-y-2">
                      {criminalExplainerResult.ingredients.map(
                        (ing: string, i: number) => {
                          const isChecked = checkedIngredients.includes(i);
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => toggleIngredientCheck(i)}
                              className={`w-full text-left p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-all cursor-pointer ${isChecked
                                ? "bg-emerald-950/35 border-emerald-500/40 text-emerald-100"
                                : "bg-black/30 border-white/10 text-neutral-200 hover:border-purple-400/40"
                                }`}
                            >
                              {isChecked ? (
                                <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <Square className="h-4 w-4 text-neutral-500 shrink-0 mt-0.5" />
                              )}
                              <span className="leading-relaxed">{ing}</span>
                            </button>
                          );
                        }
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
                  Inspect foundational statutes, constitutional articles, and judicial doctrines within {activeDomainMeta.title}. Verify each legal ingredient interactively below and trace the official statutory source.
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
                          setCheckedIngredients([]);
                        }}
                        className={`apple-glass-pill px-3 py-1 text-xs transition-all cursor-pointer ${domainConceptResult?.key === c.key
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
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyExplainer(
                          `${domainConceptResult.section_number} (${domainConceptResult.act_code}): ${domainConceptResult.heading}`
                        )
                      }
                      className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                    >
                      {copiedExplainerRef ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedExplainerRef ? "Copied" : "Copy Cite"}</span>
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#090710] border border-purple-500/20 space-y-2.5 shadow-inner">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] uppercase font-mono text-purple-300/80 font-bold">
                        Statutory / Canonical Principle Text:
                      </span>
                      {(domainConceptResult.source_url || domainSources[0]) && (
                        <a
                          href={
                            domainConceptResult.source_url ||
                            domainSources[0]?.url
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono text-emerald-300 hover:underline flex items-center gap-1"
                        >
                          <span>
                            Source:{" "}
                            {domainConceptResult.source_label ||
                              domainSources[0]?.label}
                          </span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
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
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono text-amber-300 font-bold tracking-wider">
                        Interactive Element & Legal Test Checklist:
                      </span>
                      <span className="text-[10px] font-mono text-emerald-300">
                        {checkedIngredients.length} /{" "}
                        {domainConceptResult.ingredients.length} Checked
                      </span>
                    </div>
                    <div className="space-y-2">
                      {domainConceptResult.ingredients.map((ing, i) => {
                        const isChecked = checkedIngredients.includes(i);
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => toggleIngredientCheck(i)}
                            className={`w-full text-left p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-all cursor-pointer ${isChecked
                              ? "bg-emerald-950/35 border-emerald-500/40 text-emerald-100"
                              : "bg-black/30 border-white/10 text-neutral-200 hover:border-purple-400/40"
                              }`}
                          >
                            {isChecked ? (
                              <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <Square className="h-4 w-4 text-neutral-500 shrink-0 mt-0.5" />
                            )}
                            <span className="leading-relaxed">{ing}</span>
                          </button>
                        );
                      })}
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
      {/* Tab 3: Interactive Practice Factum Problem (Multi-Problem + Hint) */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "daily_question" && dailyQ && (
        <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 max-w-4xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                {activeDomainMeta.short_label} Moot Court & Bar Problem
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {dailyQuestions.length > 1 && (
                <div className="flex items-center gap-1 bg-black/50 p-1 rounded-full border border-white/10">
                  {dailyQuestions.map((_, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => {
                        setActiveProblemIdx(pIdx);
                        setDailySelectedOption(null);
                        setDailySubmitted(false);
                        setShowProblemHint(false);
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer ${activeProblemIdx === pIdx
                        ? "bg-purple-500 text-white font-bold shadow"
                        : "text-neutral-400 hover:text-white"
                        }`}
                    >
                      Problem {pIdx + 1}
                    </button>
                  ))}
                </div>
              )}
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-300">
                {dailyQ.topic}
              </span>
            </div>
          </div>

          <div
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-base md:text-lg text-amber-50 leading-relaxed font-['Times_New_Roman',_Times,_serif] shadow-inner"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {dailyQ.scenario}
          </div>

          {!dailySubmitted && dailyQ.hint && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowProblemHint((prev) => !prev)}
                className="text-xs font-mono text-amber-300 hover:text-amber-200 flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>
                  {showProblemHint
                    ? "Hide Issue-Spotting Bench Hint"
                    : "Reveal Issue-Spotting Bench Hint"}
                </span>
              </button>
              {showProblemHint && (
                <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/35 text-xs text-amber-200">
                  <strong>Bench Hint:</strong> {dailyQ.hint}
                </div>
              )}
            </div>
          )}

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
                  className={`p-4 rounded-2xl border text-xs md:text-sm transition-all flex items-start gap-3.5 cursor-pointer ${isCorrect
                    ? "bg-emerald-950/50 border-emerald-400/80 text-emerald-100 shadow-[0_0_18px_rgba(16,185,129,0.2)]"
                    : isWrong
                      ? "bg-rose-950/50 border-rose-400/80 text-rose-100"
                      : isSelected
                        ? "bg-purple-950/50 border-purple-400 text-white"
                        : "bg-white/[0.03] border-white/10 text-neutral-300 hover:bg-white/[0.06]"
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

          {dailySubmitted && (
            <div className="p-5 rounded-2xl bg-purple-950/25 border border-purple-500/40 text-xs md:text-sm text-neutral-100 leading-relaxed space-y-3 shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-500/20 pb-2">
                <span className="text-[10px] uppercase font-mono text-purple-300 font-bold">
                  Statutory Ratio & Judicial Principle ({dailyQ.applicable_section}):
                </span>
                {(dailyQ.source_url || domainSources[0]) && (
                  <a
                    href={dailyQ.source_url || domainSources[0]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-emerald-300 hover:underline flex items-center gap-1"
                  >
                    <span>
                      {dailyQ.source_label || domainSources[0]?.label}
                    </span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <p
                className="font-['Times_New_Roman',_Times,_serif]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                {dailyQ.explanation}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            {!dailySubmitted ? (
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
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDailySelectedOption(null);
                    setDailySubmitted(false);
                  }}
                  className="apple-glass-pill px-4 py-2 text-xs text-neutral-300 hover:text-white cursor-pointer"
                >
                  Retry Problem
                </button>
                {dailyQuestions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProblemIdx(
                        (prev) => (prev + 1) % dailyQuestions.length
                      );
                      setDailySelectedOption(null);
                      setDailySubmitted(false);
                      setShowProblemHint(false);
                    }}
                    className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Try Next Problem</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 4: Landmark Judgments Explorer (3+ Precedents per Domain) */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "judgment_of_day" && activeJudgment && (
        <div className="space-y-5 max-w-4xl mx-auto">
          {/* Interactive Precedent Selector Deck */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {judgmentsList.map((j, jIdx) => {
              const isCurr = jIdx === activeJudgmentIdx;
              return (
                <button
                  key={j.id || jIdx}
                  type="button"
                  onClick={() => setActiveJudgmentIdx(jIdx)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${isCurr
                    ? "bg-gradient-to-br from-purple-950/70 to-indigo-950/60 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                    : "bg-black/50 hover:bg-white/[0.06] border-white/10"
                    }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-amber-300 font-bold">
                      Precedent {jIdx + 1}
                    </span>
                    <span className="text-neutral-400">{j.date}</span>
                  </div>
                  <h4 className="font-serif text-sm font-bold text-white line-clamp-2 leading-snug">
                    {j.case_name}
                  </h4>
                  <p className="text-[10px] font-mono text-purple-300 truncate">
                    {j.citation}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Judgment Law Report Card */}
          <div className="apple-glass-card border-white/15 p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                  {activeDomainMeta.title} • Precedent {activeJudgmentIdx + 1} of{" "}
                  {judgmentsList.length}
                </span>
              </div>
              <span className="text-xs font-mono text-amber-300 font-bold">
                {activeJudgment.citation}
              </span>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white font-serif">
                {activeJudgment.case_name}
              </h2>
              <p className="text-xs font-mono text-neutral-400 mt-1">
                {activeJudgment.bench} • Year: {activeJudgment.date}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-xs md:text-sm text-neutral-200 leading-relaxed font-sans">
              <span className="text-[10px] uppercase font-mono text-neutral-400 font-bold block">
                Case Factual Matrix & Procedural Context:
              </span>
              <p>{activeJudgment.summary}</p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-950/25 border border-purple-500/30 space-y-2 text-xs md:text-sm text-purple-200 leading-relaxed font-sans">
              <span className="text-[10px] uppercase font-mono text-purple-300 font-bold block">
                Legal Principle & Ratio Decidendi:
              </span>
              <p
                className="font-['Times_New_Roman',_Times,_serif] text-neutral-100"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                {activeJudgment.legal_significance}
              </p>
            </div>

            {activeJudgment.exam_application && (
              <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-500/30 text-xs text-amber-100 flex items-start gap-2.5">
                <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-mono text-amber-300 uppercase text-[10px] block mb-0.5">
                    Exam & Moot Memorial Usage:
                  </strong>
                  <span>{activeJudgment.exam_application}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-neutral-400">
                  Linked Provisions:
                </span>
                {activeJudgment.linked_sections.map((sec, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/10 text-neutral-200 border border-white/15 font-semibold"
                  >
                    {sec}
                  </span>
                ))}
              </div>

              {(activeJudgment.source_url || domainSources[0]) && (
                <a
                  href={activeJudgment.source_url || domainSources[0]?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill px-3.5 py-1.5 text-xs font-mono text-emerald-300 hover:text-white border-emerald-500/35 flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
                >
                  <span>
                    {activeJudgment.source_label || "Official Court Archive"}
                  </span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* Tab 5: Interactive Exam Prep Revision Guides & Law Structures */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      {!loadingBundle && activeTab === "examprep" && (
        <div className="space-y-4 max-w-5xl mx-auto">
          <div className="apple-glass-card p-6 border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                {activeDomainId === "law-structures"
                  ? "Indian Judicial, Tribunal, ADR & Norm Structures"
                  : `${activeDomainMeta.title} — Active-Recall Revision Guides`}
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                {isCriminal
                  ? "High-yield comparative synthesis covering BNS, BNSS, BSA, and Special Acts."
                  : activeDomainMeta.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-bold">
                {masteredForDomain.length} Concepts Mastered
              </span>
              <button
                type="button"
                onClick={() => {
                  setRecallMode((prev) => !prev);
                  setRevealedCards({});
                }}
                className={`apple-glass-pill px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer transition-all ${recallMode
                  ? "bg-purple-500/30 border-purple-400 text-white"
                  : "text-neutral-300 hover:text-white"
                  }`}
              >
                {recallMode ? (
                  <Eye className="h-3.5 w-3.5 text-purple-300" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5 text-neutral-400" />
                )}
                <span>
                  {recallMode
                    ? "Exit Active Recall Mode"
                    : "Blur & Test Yourself"}
                </span>
              </button>
            </div>
          </div>

          {isCriminal ? (
            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  idx: 0,
                  badge: "Revision Module 1 • Substantive Penal Law",
                  accent: "purple" as DomainAccent,
                  title: "BNS 2023: Substantive Offence Overhaul & Landmark Shifts",
                  summary:
                    "Community service as punishment, mob lynching (Sec 103(2)), organised crime (Sec 111), and replacement of colonial sedition (Sec 152).",
                  cards: [
                    {
                      heading: "1. Community Service (Section 4 & 303(2))",
                      body: "Introduced for small non-violent offences (theft under ₹5,000 for first-time offenders restoring property; defamation u/s 356(2)).",
                    },
                    {
                      heading: "2. Mob Lynching & Hate Murders (Section 103(2))",
                      body: "When 5 or more persons acting in concert commit murder on grounds of race, caste, sex, place of birth, or belief, all face death or life imprisonment.",
                    },
                    {
                      heading: "3. Organised Crime (Sec 111 & 112)",
                      body: "Codifies syndicate kidnapping, extortion, contract killing, and cybercrimes into the national penal code.",
                    },
                    {
                      heading: "4. Repeal of Sedition (Sec 152 BNS)",
                      body: "Colonial Sec. 124A IPC repealed; replaced by offences endangering sovereignty, unity, and territorial integrity.",
                    },
                  ],
                  exam_tip:
                    "Highlight Section 358 BNS savings clause when answering retrospective questions.",
                  linkTo: "/student/library" as const,
                  linkLabel: "Study BNS Chapters",
                },
                {
                  idx: 1,
                  badge: "Revision Module 2 • Criminal Procedure & Bail",
                  accent: "amber" as DomainAccent,
                  title: "BNSS 2023: Bail Categories & Undertrial Safeguards",
                  summary:
                    "One-third detention rule for first-time undertrials (Sec 479), mandatory notice of appearance (Sec 35), and Zero FIR (Sec 173).",
                  cards: [
                    {
                      heading: "1. First-Time Undertrial Bail (Section 479(1))",
                      body: "First-time offenders are entitled to mandatory release on bond after serving one-third of the maximum sentence.",
                    },
                    {
                      heading: "2. Notice of Appearance (Section 35(3))",
                      body: "Codifies Arnesh Kumar: police cannot arrest without recorded reasons for offences punishable up to 7 years.",
                    },
                    {
                      heading: "3. Zero FIR & e-FIR (Section 173)",
                      body: "Cognizable reports may be registered at any police station irrespective of territorial jurisdiction and signed within 3 days.",
                    },
                    {
                      heading: "4. Forensic Mandate (Sec 176(3) & 105)",
                      body: "Mandatory forensic team visit for ≥7 year offences and audio-video recording of searches and seizures.",
                    },
                  ],
                  exam_tip:
                    "Section 479 applies retroactively to pending undertrials (Supreme Court SMW 4/2021).",
                  linkTo: "/student/converters" as const,
                  linkLabel: "CrPC ↔ BNSS Matrix",
                },
                {
                  idx: 2,
                  badge: "Revision Module 3 • Evidence Law & Digital Proof",
                  accent: "sky" as DomainAccent,
                  title: "BSA 2023: Digital Evidence & Admissibility",
                  summary:
                    "Mandatory certificate requirements (Sec 63), primary electronic records (Sec 57), and confession rules (Sec 22-24).",
                  cards: [
                    {
                      heading: "1. Section 63 Certificate (Superseding 65B IEA)",
                      body: "Secondary electronic records require signed certification verifying device control and cryptographic hash.",
                    },
                    {
                      heading: "2. Electronic Originals as Primary (Sec. 57)",
                      body: "Simultaneous digital creations, video recordings, and distributed server files qualify directly as primary evidence.",
                    },
                    {
                      heading: "3. Police Confessions (Sec. 22-24)",
                      body: "Confessions to police remain inadmissible; only distinct facts discovered as a consequence are proved.",
                    },
                    {
                      heading: "4. Presumptions (Sec. 104 & 118)",
                      body: "Statutory dowry death and child abuse presumptions reverse evidentiary burden once foundation facts stand established.",
                    },
                  ],
                  exam_tip:
                    "Contrast Sec. 63 BSA with Arjun Panditrao Khotkar (2020) requirements.",
                  linkTo: "/student/library" as const,
                  linkLabel: "Study BSA Sections",
                },
                {
                  idx: 3,
                  badge: "Revision Module 4 • Special Criminal Legislation",
                  accent: "emerald" as DomainAccent,
                  title: "Special Criminal Statutes: POCSO, NDPS & PMLA Matrix",
                  summary:
                    "Bail restrictions, statutory twin conditions, reverse burden of proof, and special court procedures.",
                  cards: [
                    {
                      heading: "1. NDPS Sec. 37 Twin Conditions",
                      body: "Commercial quantity bail demands PP hearing plus Court satisfaction of non-guilt and non-recurrence.",
                    },
                    {
                      heading: "2. POCSO Sec. 29-30 Presumptions",
                      body: "Special Court presumes culpable act and mental state once foundational facts stand proved.",
                    },
                    {
                      heading: "3. PMLA Sec. 45 Bail Bar",
                      body: "Twin conditions upheld in Vijay Madanlal Choudhary; requires subsisting scheduled predicate offence.",
                    },
                    {
                      heading: "4. SC/ST Sec. 18 Anticipatory Bail Bar",
                      body: "Anticipatory bail barred unless FIR fails to disclose prima facie atrocity offence (Prathvi Raj Chauhan).",
                    },
                  ],
                  exam_tip:
                    "Distinguish small, intermediate, and commercial NDPS contraband thresholds before applying Sec. 37.",
                  linkTo: "/student/library" as const,
                  linkLabel: "Explore Special Acts",
                },
              ].map((mod) => {
                const gStyle = ACCENT_STYLES[mod.accent];
                const isOpen = expandedGuide === mod.idx;
                return (
                  <div
                    key={mod.idx}
                    className={`rounded-3xl border p-6 space-y-4 shadow-xl transition-all relative overflow-hidden ${gStyle.card}`}
                  >
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 opacity-80 ${gStyle.topBar}`}
                    />
                    <div
                      className="flex items-start justify-between cursor-pointer gap-4"
                      onClick={() =>
                        setExpandedGuide((prev) =>
                          prev === mod.idx ? null : mod.idx
                        )
                      }
                    >
                      <div className="space-y-1.5">
                        <span
                          className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold tracking-wider shadow-sm inline-block ${gStyle.badge}`}
                        >
                          {mod.badge}
                        </span>
                        <h3 className="text-base font-bold text-white">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-neutral-300 leading-relaxed font-light">
                          {mod.summary}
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {mod.cards.map((card, cIdx) => {
                            const cardKey = `crim-${mod.idx}-${cIdx}`;
                            const isMastered = masteredForDomain.includes(cardKey);
                            const isBlurred =
                              recallMode && !revealedCards[cardKey];

                            return (
                              <div
                                key={cIdx}
                                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <strong className="text-purple-200 font-mono text-[11px]">
                                    {card.heading}
                                  </strong>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleMastery(cardKey)}
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${isMastered
                                      ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold"
                                      : "bg-white/5 border-white/15 text-neutral-400 hover:text-white"
                                      }`}
                                  >
                                    {isMastered ? "Mastered ✓" : "Mark Mastered"}
                                  </button>
                                </div>
                                <div
                                  onClick={() =>
                                    isBlurred &&
                                    setRevealedCards((prev) => ({
                                      ...prev,
                                      [cardKey]: true,
                                    }))
                                  }
                                  className={`leading-relaxed text-neutral-300 transition-all ${isBlurred
                                    ? "blur-sm select-none cursor-pointer hover:blur-[2px]"
                                    : ""
                                    }`}
                                  title={
                                    isBlurred ? "Click to reveal answer" : undefined
                                  }
                                >
                                  {card.body}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                          <span className="text-[11px] font-mono text-amber-300">
                            Exam Tip: {mod.exam_tip}
                          </span>
                          <div className="flex items-center gap-2">
                            <a
                              href={
                                (activeDomainId
                                  ? resolveTopicSource(
                                      mod.title,
                                      activeDomainId,
                                      domainSources
                                    ).url
                                  : domainSources[0]?.url) ||
                                "https://www.indiacode.nic.in/handle/123456789/21808"
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-mono text-emerald-300 hover:underline flex items-center gap-1"
                            >
                              <span>
                                {(activeDomainId
                                  ? resolveTopicSource(
                                      mod.title,
                                      activeDomainId,
                                      domainSources
                                    ).label
                                  : domainSources[0]?.label) ||
                                  "Official Statutory Source"}
                              </span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <Link
                              to={mod.linkTo}
                              className="apple-glass-pill px-3 py-1 text-xs text-purple-200 hover:text-white flex items-center gap-1"
                            >
                              <span>{mod.linkLabel}</span>
                              <ChevronRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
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
                          {guide.cards.map((card, cIdx) => {
                            const cardKey = `${activeDomainId}-${gIdx}-${cIdx}`;
                            const isMastered = masteredForDomain.includes(cardKey);
                            const isBlurred =
                              recallMode && !revealedCards[cardKey];

                            return (
                              <div
                                key={cIdx}
                                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <strong className="text-purple-200 font-mono text-[11px]">
                                    {card.heading}
                                  </strong>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleMastery(cardKey)}
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${isMastered
                                      ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold"
                                      : "bg-white/5 border-white/15 text-neutral-400 hover:text-white"
                                      }`}
                                  >
                                    {isMastered ? "Mastered ✓" : "Mark Mastered"}
                                  </button>
                                </div>
                                <div
                                  onClick={() =>
                                    isBlurred &&
                                    setRevealedCards((prev) => ({
                                      ...prev,
                                      [cardKey]: true,
                                    }))
                                  }
                                  className={`leading-relaxed text-neutral-300 transition-all ${isBlurred
                                    ? "blur-sm select-none cursor-pointer hover:blur-[2px]"
                                    : ""
                                    }`}
                                  title={
                                    isBlurred ? "Click to reveal answer" : undefined
                                  }
                                >
                                  {card.body}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                          <span className="text-[11px] font-mono text-amber-300">
                            Exam Tip: {guide.exam_tip}
                          </span>
                          {(guide.sources || domainSources).length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                              {(guide.sources || domainSources).map((s, sIdx) => (
                                <a
                                  key={sIdx}
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-mono text-emerald-300 hover:underline flex items-center gap-1"
                                >
                                  <span>{s.label}</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              ))}
                            </div>
                          )}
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
