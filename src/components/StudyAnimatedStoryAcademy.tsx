import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Clapperboard,
  CheckCircle2,
  XCircle,
  Brain,
  Eye,
  EyeOff,
  Sparkles,
  Award,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";
import type { LawDomainId } from "@/lib/student-study-domains";
import {
  getDomainStoryCourse,
  getStoryRecallMap,
  markStoryChapterRecalled,
  type StoryTheme,
} from "@/lib/study-domain-stories";

const STORY_PALETTE: Record<string, string> = {
  S: "#fed7aa",
  K: "#0f172a",
  H: "#1e1b4b",
  W: "#f8fafc",
  w: "#cbd5e1",
  P: "#7c3aed",
  p: "#a855f7",
  E: "#059669",
  e: "#34d399",
  B: "#09090b",
  b: "#27272a",
  C: "#b45309",
  U: "#1d4ed8",
  G: "#fbbf24",
  g: "#d97706",
  Y: "#fef08a",
  R: "#ef4444",
  D: "#0ea5e9",
  d: "#7dd3fc",
  M: "#451a03",
  m: "#92400e",
  X: "#475569",
  ".": "transparent",
};

const PixelGrid = React.memo(function PixelGrid({
  matrix,
  pixelSize = 4.8,
}: {
  matrix: string[];
  pixelSize?: number;
}) {
  const height = matrix.length;
  const width = Math.max(...matrix.map((r) => r.length));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{
        width: "100%",
        maxWidth: width * pixelSize,
        height: "auto",
        aspectRatio: `${width}/${height}`,
        imageRendering: "pixelated",
        shapeRendering: "crispEdges",
        display: "block",
      }}
    >
      {matrix.map((row, y) =>
        row.split("").map((ch, x) => {
          const fill = STORY_PALETTE[ch];
          if (!fill || fill === "transparent") return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
});

const ACTOR_CITIZEN_A = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  "....PPWWPP....",
  "..PPPPWWPPPP..",
  ".pPPPPWWPPPPp.",
  "..PPPPPPPPPP..",
  "...PPWWWWPP...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const ACTOR_CITIZEN_ACTION = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  "....PPWWPP....",
  "..PPPPWWPPPP..",
  ".pPPPPWWPPGGY.",
  "..PPPPPPPPGG..",
  "...PPWWWWPP...",
  "....bbb.bbb...",
  "....KK...KK...",
];

const ACTOR_PARTNER_Z = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  "....EEWWEE....",
  "..EEEEWWEEEE..",
  ".eEEEEWWEEEEe.",
  "..EEEEEEEEEE..",
  "...EEWWWWEE...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const ACTOR_POLICE = [
  "....UUUUUU....",
  "...UUUUUUUU...",
  "...UGGUUUUH...",
  "...CCSSSSCC...",
  "...CSKSSKSC...",
  "....CCWWCC....",
  "..CCCCWWCCCC..",
  ".GCCCCGGCCCCm.",
  "..CCCCCCCCCC..",
  "...CCmmmmCC...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const ACTOR_JUDGE_A = [
  "....wwwwww....",
  "...wwwwwwww...",
  "...wwSSSSww...",
  "...wKSSSSKw...",
  "...wwSSSSww...",
  "....BBWWBB....",
  "..BBBBWWBBBB..",
  ".bBBBBWWBBBBb.",
  "MMMMMMMMMMMMMM",
  "MmMMMMGGMMMMmM",
  "MMMMMMMMMMMMMM",
  "KKKKKKKKKKKKKK",
];

const ACTOR_JUDGE_B = [
  "....wwwwww....",
  "...wwwwwwww...",
  "...wwSSSSww...",
  "...wKSSSSKw...",
  "...wwSSSSww...",
  "....BBWWBB..GG",
  "..BBBBWWBBBBm.",
  ".bBBBBWWBBBY..",
  "MMMMMMMMMMYYY.",
  "MmMMMMGGMMMMmM",
  "MMMMMMMMMMMMMM",
  "KKKKKKKKKKKKKK",
];

const STORY_PROPS: Record<StoryTheme, { a: string[]; b: string[] }> = {
  criminal_action: {
    a: [".Y..RR..Y", "..RYRRYR.", "..RRRRRR.", ".Y..RR..Y"],
    b: ["Y..RRRR.Y", ".YYRRRYY.", ".RRRRRRRR", "Y..RRRR.Y"],
  },
  constitutional_writ: {
    a: ["..GGGGGG.", ".GWWWWWWG", ".GWPPPPWG", "..GGGGGG."],
    b: [".YGGGGGGY", "YGWWWWWWG", "YGWDDDDWG", "..GGGGGG."],
  },
  civil_contract: {
    a: [".WWWWWWWW", ".WGGGGGGW", ".WWGGGGWW", ".WWWWWWWW"],
    b: [".WWWWWWWW", ".WEEEEEEW", ".WWYYYYWW", ".WWWWWWWW"],
  },
  admin_bench: {
    a: ["..GGGGGG.", "..G.GG.G.", ".GG.GG.GG", "..gggggg."],
    b: [".GGGGGGG.", "GG..GG..G", ".GG.GG.GG", "..gggggg."],
  },
  cyber_cloud: {
    a: [".DDDDDDDD", ".DWWWWWWd", ".DDEEWWWd", ".DDDDDDDD"],
    b: [".dDDDDDDd", ".DWWYYWWd", ".DDPPWWWd", ".DDDDDDDD"],
  },
  family_home: {
    a: ["...RRRR..", "..RWWWW.", ".RWWGGWWR", ".RRRRRRRR"],
    b: ["...RRRR..", "..REEEER.", ".RWWYYWWR", ".RRRRRRRR"],
  },
  commerce_tax: {
    a: ["..GGGGGG.", ".GYYYYYYG", ".GGggggGG", "..GGGGGG."],
    b: [".YGGGGGGY", ".GWWYYWWG", ".GGggggGG", "..GGGGGG."],
  },
  global_treaty: {
    a: ["..DDDDDD.", ".DEEDDDED", ".DDDEEDDD", "..DDDDDD."],
    b: [".dDDDDDDd", ".DEEYYYED", ".DDDGGDDD", "..DDDDDD."],
  },
  reputation_speech: {
    a: ["..RRRR...", ".RRRRRYY.", "..RRRR...", "..KK....."],
    b: ["..RRRR.Y.", ".RRRRRYYY", "..RRRR.Y.", "..KK....."],
  },
};

const SCENE_DURATION_MS = 7200;

export function StudyAnimatedStoryAcademy({ domainId }: { domainId: LawDomainId }) {
  const course = useMemo(() => getDomainStoryCourse(domainId), [domainId]);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [recallMap, setRecallMap] = useState<Record<string, boolean>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [recallSubmitted, setRecallSubmitted] = useState(false);
  const [blurFormula, setBlurFormula] = useState(false);
  const [hideExampleOutcomes, setHideExampleOutcomes] = useState(false);
  const [revealedExampleIdx, setRevealedExampleIdx] = useState<Record<number, boolean>>({});

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 1.5>(1);
  const [animFrame, setAnimFrame] = useState(0);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Load persisted recall mastery when domain switches
  useEffect(() => {
    setChapterIdx(0);
    setSelectedOption(null);
    setRecallSubmitted(false);
    setPlayheadMs(0);
    setIsPlaying(true);
    const all = getStoryRecallMap();
    setRecallMap(all[domainId] || {});
  }, [domainId]);

  const activeChapter = course.chapters[chapterIdx] || course.chapters[0]!;
  const scenes = activeChapter.scenes;

  // Reset scene playhead + quiz state on chapter change
  useEffect(() => {
    setPlayheadMs(0);
    setIsPlaying(true);
    setSelectedOption(null);
    setRecallSubmitted(false);
    setRevealedExampleIdx({});
  }, [chapterIdx, domainId]);

  // Pause timers when scrolled offscreen for smooth scroll performance
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activelyRunning = isPlaying && isInView;
  const stepDuration = SCENE_DURATION_MS / speedMultiplier;
  const totalDurationMs = stepDuration * scenes.length;
  const sceneIndex = Math.min(
    scenes.length - 1,
    Math.floor(playheadMs / stepDuration)
  );
  const sceneProgressPct = ((playheadMs % stepDuration) / stepDuration) * 100;

  useEffect(() => {
    if (!activelyRunning) return;
    const t = setInterval(() => {
      setAnimFrame((prev) => (prev + 1) % 4);
    }, 420);
    return () => clearInterval(t);
  }, [activelyRunning]);

  useEffect(() => {
    if (!activelyRunning) return;
    const tickMs = 250;
    const t = setInterval(() => {
      setPlayheadMs((prev) => (prev + tickMs >= totalDurationMs ? 0 : prev + tickMs));
    }, tickMs);
    return () => clearInterval(t);
  }, [activelyRunning, totalDurationMs]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (!voiceEnabled || !isPlaying) return;
    const sc = scenes[sceneIndex];
    if (!sc) return;
    const utt = new SpeechSynthesisUtterance(
      `${sc.chapterStage}. ${sc.headline}. ${sc.narrativeText}`
    );
    utt.rate = speedMultiplier === 1.5 ? 1.15 : 1.0;
    window.speechSynthesis.speak(utt);
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [voiceEnabled, isPlaying, sceneIndex, scenes, speedMultiplier]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const currentScene = scenes[sceneIndex] || scenes[0];
  const frameEven = animFrame % 2 === 0;
  const propPair = STORY_PROPS[activeChapter.theme] || STORY_PROPS.constitutional_writ;

  const masteredCount = course.chapters.filter((ch) => recallMap[ch.id]).length;
  const masteryPct = Math.round((masteredCount / course.chapters.length) * 100);

  function jumpToScene(idx: number) {
    setPlayheadMs(idx * stepDuration);
  }

  function handleCheckRecall() {
    if (selectedOption === null) return;
    setRecallSubmitted(true);
    if (selectedOption === activeChapter.recall.correctIndex) {
      const updated = markStoryChapterRecalled(domainId, activeChapter.id);
      setRecallMap(updated);
      toast.success(`Chapter ${activeChapter.number} recalled cleanly!`);
    }
  }

  const totalSec = Math.round(totalDurationMs / 1000);
  const elapsedSec = Math.min(totalSec, Math.round(playheadMs / 1000));
  const formatClock = (s: number) => `00:${String(s).padStart(2, "0")}`;

  const leftSprite =
    sceneIndex === 2
      ? frameEven
        ? ACTOR_JUDGE_A
        : ACTOR_JUDGE_B
      : activeChapter.theme === "criminal_action" && sceneIndex === 0
      ? ACTOR_POLICE
      : sceneIndex === 1 && !frameEven
      ? ACTOR_CITIZEN_ACTION
      : ACTOR_CITIZEN_A;

  const rightSprite =
    sceneIndex === 2 ? ACTOR_CITIZEN_A : ACTOR_PARTNER_Z;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Whole-Subject Syllabus Mastery Overview */}
      <div className="rounded-3xl bg-[#110d1b] border border-purple-500/30 p-5 md:p-6 space-y-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-fuchsia-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-fuchsia-300 font-semibold">
                Full-Subject Interactive Story Academy &amp; Recall
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white font-serif">
              {course.courseTitle}
            </h3>
            <p className="text-xs md:text-sm text-neutral-300 max-w-3xl leading-relaxed">
              {course.overview}
            </p>
          </div>

          <div className="rounded-2xl bg-purple-950/40 border border-purple-400/40 px-4 py-3 text-center shrink-0 min-w-[165px]">
            <span className="text-[10px] font-mono uppercase text-purple-300 block">
              Subject Recall Mastery
            </span>
            <span className="text-lg font-bold text-white font-mono">
              {masteredCount} / {course.chapters.length} Modules
            </span>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Whole-Subject Chapter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {course.chapters.map((ch, idx) => {
            const isActive = idx === chapterIdx;
            const isMastered = Boolean(recallMap[ch.id]);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChapterIdx(idx)}
                className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer space-y-1.5 ${
                  isActive
                    ? "bg-purple-600/25 border-purple-400/80 shadow-md"
                    : "bg-white/[0.03] hover:bg-white/[0.07] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30 font-bold">
                    Ch. {ch.number}
                  </span>
                  {isMastered ? (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Recalled
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-neutral-500">
                      Story + Quiz
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                  {ch.title}
                </p>
                <p className="text-[10px] font-mono text-neutral-400 truncate">
                  {ch.statutesCovered}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Widescreen 16-Bit Animated Subject Story Cinema */}
      <div
        ref={stageRef}
        className="rounded-3xl border border-purple-400/40 bg-[#0b0815] overflow-hidden shadow-xl"
      >
        {/* Top Transport Header */}
        <div className="px-5 md:px-6 py-4 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/40 flex items-center justify-center text-fuchsia-300 shrink-0">
              <Clapperboard className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm md:text-base font-semibold text-white">
                  Chapter {activeChapter.number}: {activeChapter.title}
                </span>
                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${
                    isPlaying
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                      : "bg-neutral-800 text-neutral-300 border-white/15"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPlaying ? "bg-emerald-400 animate-pulse" : "bg-neutral-400"
                    }`}
                  />
                  {isPlaying ? "PLAYING STORY" : "PAUSED"}
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-400 mt-0.5">
                {activeChapter.castLine} • {activeChapter.statutesCovered}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="rounded-full bg-purple-600/35 hover:bg-purple-600/50 border border-purple-400/60 px-3.5 py-1.5 text-xs text-white flex items-center gap-1.5 cursor-pointer font-medium transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPlayheadMs(0);
                setIsPlaying(true);
              }}
              className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-3 py-1.5 text-xs text-neutral-200 hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={() => setSpeedMultiplier((s) => (s === 1 ? 1.5 : 1))}
              className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-2.5 py-1.5 text-xs font-mono text-neutral-200 hover:text-white cursor-pointer"
            >
              {speedMultiplier}x
            </button>

            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              className={`rounded-full border px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
                voiceEnabled
                  ? "bg-amber-500/25 border-amber-400/50 text-amber-200"
                  : "bg-white/[0.06] hover:bg-white/[0.12] border-white/20 text-neutral-200 hover:text-white"
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{voiceEnabled ? "Voice On" : "Voice"}</span>
            </button>
          </div>
        </div>

        {/* Cinema Screen + Animated Characters */}
        <div className="p-5 md:p-6 space-y-5">
          <div className="rounded-2xl border border-purple-500/35 bg-[#06040e] p-5 md:p-7 relative overflow-hidden space-y-5">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.22) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/25 border border-purple-400/45 text-purple-200 uppercase tracking-wider font-semibold">
                  {currentScene.chapterStage}
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200">
                  {currentScene.actionBadge}
                </span>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                {formatClock(elapsedSec)} / {formatClock(totalSec)}
              </span>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto space-y-5">
              {/* Dialogue Bubbles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-purple-950/75 border border-purple-400/50 px-4 py-3 text-xs md:text-sm text-purple-50 leading-relaxed">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 block mb-1 font-semibold">
                    {currentScene.actorLeft}:
                  </span>
                  “{currentScene.speechLeft}”
                </div>

                <div className="rounded-xl bg-emerald-950/65 border border-emerald-400/45 px-4 py-3 text-xs md:text-sm text-emerald-50 leading-relaxed sm:text-right">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 block mb-1 font-semibold">
                    {currentScene.actorRight}:
                  </span>
                  “{currentScene.speechRight}”
                </div>
              </div>

              {/* Animated Sprites Floor */}
              <div className="flex items-end justify-around gap-4 px-2 sm:px-8 pt-2 pb-3 border-b-2 border-purple-500/35">
                <div
                  className={`flex flex-col items-center gap-2 transition-transform duration-300 ${
                    sceneIndex === 1 && !frameEven ? "translate-x-2 -translate-y-0.5" : ""
                  }`}
                >
                  <PixelGrid matrix={leftSprite} pixelSize={5} />
                  <span className="text-xs font-mono text-purple-200 bg-black/60 border border-purple-500/30 px-3 py-0.5 rounded-full">
                    {currentScene.actorLeft}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-2 pb-3">
                  <div
                    className={`transition-transform duration-300 ${
                      animFrame === 0
                        ? "-translate-x-2"
                        : animFrame === 1
                        ? "-translate-y-1.5 scale-110"
                        : animFrame === 2
                        ? "translate-x-2"
                        : "-translate-y-0.5 scale-105"
                    }`}
                  >
                    <PixelGrid matrix={frameEven ? propPair.a : propPair.b} pixelSize={5.5} />
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/45 text-amber-200 font-semibold">
                    {currentScene.propLabel}
                  </span>
                </div>

                <div
                  className={`flex flex-col items-center gap-2 transition-transform duration-300 ${
                    sceneIndex === 1 && !frameEven ? "-translate-y-1.5" : ""
                  }`}
                >
                  <PixelGrid matrix={rightSprite} pixelSize={5} />
                  <span className="text-xs font-mono text-emerald-200 bg-black/60 border border-emerald-500/30 px-3 py-0.5 rounded-full">
                    {currentScene.actorRight}
                  </span>
                </div>
              </div>
            </div>

            {/* Full Scene Subtitle */}
            <div className="relative z-10 max-w-4xl mx-auto rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-center space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 block">
                Animated Story Lesson
              </span>
              <p className="text-xs sm:text-sm text-amber-100 leading-relaxed font-medium">
                {currentScene.screenCaption}
              </p>
            </div>
          </div>

          {/* Scrubber Bar & Scene Stepper */}
          <div className="space-y-3">
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-emerald-400 transition-[width] duration-300 ease-linear"
                style={{
                  width: `${((sceneIndex + sceneProgressPct / 100) / scenes.length) * 100}%`,
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {scenes.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer border ${
                      sceneIndex === idx
                        ? "bg-purple-500/35 border-purple-400/80 text-white font-semibold"
                        : "bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {sc.chapterStage}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    jumpToScene((sceneIndex - 1 + scenes.length) % scenes.length)
                  }
                  className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpToScene((sceneIndex + 1) % scenes.length)}
                  className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Story Narrative & Blur-to-Test Memory Formula */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{currentScene.chapterStage} — Story Breakdown</span>
              </div>
              <h5
                className="text-lg font-bold text-white font-['Times_New_Roman',_Times,_serif]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                {currentScene.headline}
              </h5>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentScene.narrativeText}
              </p>
              <div className="pt-2 border-t border-white/10 text-xs text-amber-200 flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{currentScene.memoryHook}</span>
              </div>
            </div>

            {/* Active Recall Formula Blur Card */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-amber-950/30 to-purple-950/30 border border-amber-500/35 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    Memory Hook &amp; Recall Formula
                  </span>
                  <button
                    type="button"
                    onClick={() => setBlurFormula((b) => !b)}
                    className="rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 px-2.5 py-1 text-[11px] font-mono text-amber-200 flex items-center gap-1 cursor-pointer"
                  >
                    {blurFormula ? (
                      <>
                        <Eye className="h-3 w-3" />
                        <span>Reveal</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" />
                        <span>Blur &amp; Test</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  onClick={() => blurFormula && setBlurFormula(false)}
                  className={`p-4 rounded-xl bg-black/45 border border-white/10 text-xs md:text-sm text-white leading-relaxed font-medium transition-all ${
                    blurFormula ? "blur-sm select-none cursor-pointer" : ""
                  }`}
                >
                  {activeChapter.recall.memoryFormula}
                </div>
              </div>

              <p className="text-[11px] font-mono text-neutral-400">
                Tip: Click &ldquo;Blur &amp; Test&rdquo;, try reciting the chapter formula aloud from the animation, then click to verify!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5+ Real-World Examples & Illustrations (With Optional Blur Recall) */}
      <div className="rounded-3xl bg-[#100c1a] border border-purple-500/25 p-5 md:p-7 space-y-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold">
                {activeChapter.illustrations.length} Real-World Examples &amp; Illustrations
              </span>
            </div>
            <h4 className="text-sm md:text-base font-bold text-white">
              Apply Chapter {activeChapter.number} Across {activeChapter.illustrations.length} Fact Situations
            </h4>
          </div>

          <button
            type="button"
            onClick={() => {
              setHideExampleOutcomes((prev) => !prev);
              setRevealedExampleIdx({});
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-mono flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-colors ${
              hideExampleOutcomes
                ? "bg-amber-500/25 border-amber-400/60 text-amber-200"
                : "bg-white/[0.05] hover:bg-white/[0.1] border-white/15 text-neutral-300 hover:text-white"
            }`}
          >
            {hideExampleOutcomes ? (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Show All Verdicts</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide Verdicts (Test Yourself)</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {activeChapter.illustrations.map((exItem, exIdx) => {
            const isBlurred = hideExampleOutcomes && !revealedExampleIdx[exIdx];
            const letter = String.fromCharCode(97 + exIdx);
            return (
              <div
                key={exIdx}
                className="p-4 md:p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-400/40 transition-colors space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-200 font-mono text-xs flex items-center justify-center font-bold shrink-0">
                      ({letter})
                    </span>
                    <span className="text-xs md:text-sm font-semibold text-white">
                      {exItem.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-200 border border-sky-400/35">
                    {exItem.ruleApplied}
                  </span>
                </div>

                <p
                  className="text-xs md:text-sm text-neutral-200 leading-relaxed font-['Times_New_Roman',_Times,_serif]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {exItem.situation}
                </p>

                <div
                  onClick={() =>
                    isBlurred &&
                    setRevealedExampleIdx((prev) => ({ ...prev, [exIdx]: true }))
                  }
                  className={`p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-emerald-100 leading-relaxed flex items-start gap-2 transition-all ${
                    isBlurred ? "cursor-pointer hover:bg-emerald-950/40" : ""
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 mr-2 font-bold">
                      Verdict:
                    </span>
                    <span className={isBlurred ? "blur-sm select-none" : ""}>
                      {exItem.outcome}
                    </span>
                    {isBlurred && (
                      <span className="ml-2 text-[10px] font-mono text-amber-300 underline">
                        (Click to reveal)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Story Active-Recall Checkpoint */}
      <div className="rounded-3xl bg-[#110e1c] border border-emerald-500/30 p-5 md:p-7 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm md:text-base font-bold text-white">
                Chapter {activeChapter.number} Active Recall Checkpoint
              </h4>
              <p className="text-xs text-neutral-400">
                Solve this scenario based on the animated story to lock Chapter {activeChapter.number} into memory.
              </p>
            </div>
          </div>

          {recallMap[activeChapter.id] && (
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-semibold">
              Module Mastered ✓
            </span>
          )}
        </div>

        <p
          className="text-sm md:text-base text-white leading-relaxed font-['Times_New_Roman',_Times,_serif]"
          style={{ fontFamily: "'Times New Roman', Times, serif" }}
        >
          {activeChapter.recall.question}
        </p>

        <div className="grid grid-cols-1 gap-2.5">
          {activeChapter.recall.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === activeChapter.recall.correctIndex;

            let optionStyle =
              "bg-white/[0.03] hover:bg-white/[0.07] border-white/10 text-neutral-200";
            if (recallSubmitted) {
              if (isCorrect) {
                optionStyle =
                  "bg-emerald-950/50 border-emerald-400/70 text-emerald-100";
              } else if (isSelected && !isCorrect) {
                optionStyle = "bg-rose-950/50 border-rose-400/70 text-rose-100";
              } else {
                optionStyle = "bg-white/[0.02] border-white/5 text-neutral-500";
              }
            } else if (isSelected) {
              optionStyle = "bg-purple-600/30 border-purple-400/80 text-white";
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={recallSubmitted}
                onClick={() => setSelectedOption(idx)}
                className={`p-3.5 rounded-xl border text-left text-xs md:text-sm transition-colors flex items-start gap-3 cursor-pointer ${optionStyle}`}
              >
                <span className="h-5 w-5 rounded-md bg-white/10 font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {recallSubmitted && (
          <div
            className={`p-4 rounded-2xl border text-xs md:text-sm leading-relaxed space-y-1.5 ${
              selectedOption === activeChapter.recall.correctIndex
                ? "bg-emerald-950/35 border-emerald-400/45 text-emerald-100"
                : "bg-amber-950/35 border-amber-400/45 text-amber-100"
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              {selectedOption === activeChapter.recall.correctIndex ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Spot-on Recall!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                  <span>
                    Review Note — Option{" "}
                    {String.fromCharCode(65 + activeChapter.recall.correctIndex)} is right:
                  </span>
                </>
              )}
            </div>
            <p className="text-neutral-200">{activeChapter.recall.explanation}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            {!recallSubmitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheckRecall}
                className="rounded-full bg-white text-black hover:bg-neutral-200 disabled:opacity-40 px-5 py-2 text-xs font-semibold cursor-pointer transition-colors"
              >
                Verify Recall Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setRecallSubmitted(false);
                }}
                className="rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 px-4 py-2 text-xs text-neutral-200 cursor-pointer"
              >
                Retry Checkpoint
              </button>
            )}
          </div>

          {chapterIdx < course.chapters.length - 1 && (
            <button
              type="button"
              onClick={() => setChapterIdx((c) => Math.min(course.chapters.length - 1, c + 1))}
              className="rounded-full bg-purple-600/35 hover:bg-purple-600/55 border border-purple-400/60 px-4 py-2 text-xs text-white font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Next Story Chapter ({chapterIdx + 2}/{course.chapters.length})</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
