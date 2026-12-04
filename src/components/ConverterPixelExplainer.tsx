import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Film,
  Sparkles,
  Scale,
  Gavel,
  Clapperboard,
} from "lucide-react";
import type { SectionMapping } from "@/lib/student-legal-library";
import {
  getIllustrationForMapping,
  type IllustrationTheme,
} from "@/lib/converter-illustrations";

// ═════════════════════════════════════════════════════════════════════════════
// 16-BIT PIXEL ART PALETTE FOR SITUATIONAL STORY SCENES
// ═════════════════════════════════════════════════════════════════════════════
const PALETTE: Record<string, string> = {
  // Skin & Features
  S: "#fed7aa", // Warm skin
  s: "#fdba74", // Skin shade
  K: "#0f172a", // Eyes / dark outline

  // Outfits
  H: "#1e1b4b", // Dark hair
  h: "#4338ca", // Hair shine
  W: "#f8fafc", // White paper / collar / tabs
  w: "#cbd5e1", // Silver / grey paper shade
  P: "#7c3aed", // Royal violet jacket
  p: "#a855f7", // Purple highlight
  E: "#059669", // Emerald shirt
  e: "#34d399", // Emerald shine
  B: "#09090b", // Judicial black robe
  b: "#27272a", // Charcoal shade
  C: "#b45309", // Khaki police uniform
  c: "#78350f", // Khaki belt / shadow
  U: "#1d4ed8", // Police blue cap / uniform trim

  // Props, Gold, Flames & Tech
  G: "#fbbf24", // Gold / badge / brass
  g: "#d97706", // Bronze shadow
  Y: "#fef08a", // Bright spark yellow
  R: "#ef4444", // Danger / red stamp / bar
  r: "#fca5a5", // Light red
  D: "#0ea5e9", // Digital cyan screen
  d: "#7dd3fc", // Light cyan glow
  M: "#451a03", // Wood bench / desk
  m: "#92400e", // Warm wood trim
  X: "#475569", // Iron jail bars / camera metal
  ".": "transparent",
};

const PixelGrid = React.memo(function PixelGrid({
  matrix,
  pixelSize = 4.6,
  className = "",
}: {
  matrix: string[];
  pixelSize?: number;
  className?: string;
}) {
  const height = matrix.length;
  const width = Math.max(...matrix.map((r) => r.length));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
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
          const fill = PALETTE[ch];
          if (!fill || fill === "transparent") return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
});

// ═════════════════════════════════════════════════════════════════════════════
// 16-BIT CHARACTER & PROP SPRITES
// ═════════════════════════════════════════════════════════════════════════════

const PERSON_A_IDLE = [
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

const PERSON_A_ACT = [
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

const PERSON_Z_IDLE = [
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

const PERSON_Z_REACT = [
  "....RRRRRR....",
  "...RHHHHHHR...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  ".e..EEWWEE..e.",
  ".SS.EEWWEE.SS.",
  "..EEEEWWEEEE..",
  "..EEEEEEEEEE..",
  "...EEWWWWEE...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const POLICE_A = [
  "....UUUUUU....",
  "...UUUUUUUU...",
  "...UGGUUUUH...",
  "...CCSSSSCC...",
  "...CSKSSKSC...",
  "....CCWWCC....",
  "..CCCCWWCCCC..",
  ".GCCCCGGCCCCc.",
  "..CCCCCCCCCC..",
  "...CCccccCC...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const POLICE_WRITE = [
  "....UUUUUU....",
  "...UUUUUUUU...",
  "...UGGUUUUH...",
  "...CCSSSSCC...",
  "...CSKSSKSC...",
  "....CCWWCC....",
  "..CCCCWWCCWW..",
  ".GCCCCGGCCWWW.",
  "..CCCCCCCCWW..",
  "...CCccccCC...",
  "...bbb..bbb...",
  "...KK....KK...",
];

const JUDGE_BENCH_A = [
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

const JUDGE_BENCH_STRIKE = [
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

const PROP_SPRITES: Record<IllustrationTheme, { a: string[]; b: string[] }> = {
  theft_take: {
    a: ["...GGGG..", "..GYYYYG.", "..G.DD.G.", "...GGGG.."],
    b: ["..YGGGGY.", ".YGWWWWGY", "..G.dd.G.", "...GGGG.."],
  },
  deceit_fraud: {
    a: ["..GGGGGG.", ".GYYYYYYG", ".GGggggGG", "..GGGGGG."],
    b: ["..GRRRRG.", ".GYWWWWYG", ".GRggggRG", "..GGGGGG."],
  },
  violent_confrontation: {
    a: [".Y..RR..Y", "..RYRRYR.", "..RRRRRR.", ".Y..RR..Y"],
    b: ["Y..RRRR.Y", ".YYRRRYY.", ".RRRRRRRR", "Y..RRRR.Y"],
  },
  conspiracy_secret: {
    a: [".WWWWWWWW", ".WRRWWWWW", ".WWWWGGWW", ".WWWWWWWW"],
    b: [".WWWWWWWW", ".WRRRWWWW", ".WWWWYYWW", ".WWWWWWWW"],
  },
  police_procedure: {
    a: [".DDDDDDDD", ".DWWWWWWd", ".DWDDWWWd", ".DDDDDDDD"],
    b: [".dDDDDDDd", ".DWWYYWWd", ".DWEEDWWd", ".DDDDDDDD"],
  },
  court_bail: {
    a: [".X.X.X.X.", ".X.X.X.X.", ".GGGGGGGG", ".X.X.X.X."],
    b: [".X.....X.", ".X.EEEE.X", ".G.EEEE.G", ".X.....X."],
  },
  digital_evidence: {
    a: [".XXXXXXXX", ".XDDDDDDX", ".XDWWWWdX", ".XXXXXXXX"],
    b: [".XXXXXXXX", ".XDEEEEDX", ".XDYYYYdX", ".XXXXXXXX"],
  },
  reputation_speech: {
    a: ["..RRRR...", ".RRRRRYY.", "..RRRR...", "..KK....."],
    b: ["..RRRR.Y.", ".RRRRRYYY", "..RRRR.Y.", "..KK....."],
  },
  family_dowry: {
    a: ["...MMMM..", "..MMMMMM.", ".MWWGGWWM", ".MMMMMMMM"],
    b: ["...MMMM..", "..MRRRRM.", ".MWWYYWWM", ".MMMMMMMM"],
  },
};

const SCENE_DURATION_MS = 7000;

export function ConverterPixelExplainer({ item }: { item: SectionMapping }) {
  const story = useMemo(() => getIllustrationForMapping(item), [item]);
  const scenes = story.scenes;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 1.5>(1);
  const [animFrame, setAnimFrame] = useState(0);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Pause background timers when scrolled offscreen so page scrolling stays 60/120fps
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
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
    setPlayheadMs(0);
    setIsPlaying(true);
  }, [item.src_act, item.src_sec, item.tgt_act, item.tgt_sec]);

  useEffect(() => {
    if (!activelyRunning) return;
    const spriteTimer = setInterval(() => {
      setAnimFrame((prev) => (prev + 1) % 4);
    }, 420);
    return () => clearInterval(spriteTimer);
  }, [activelyRunning]);

  useEffect(() => {
    if (!activelyRunning) return;
    const tickMs = 250;
    const timer = setInterval(() => {
      setPlayheadMs((prev) => (prev + tickMs >= totalDurationMs ? 0 : prev + tickMs));
    }, tickMs);
    return () => clearInterval(timer);
  }, [activelyRunning, totalDurationMs]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (!voiceEnabled || !isPlaying) return;

    const activeScene = scenes[sceneIndex];
    if (!activeScene) return;

    const utterance = new SpeechSynthesisUtterance(
      `${activeScene.chapter}. ${activeScene.headline}. ${activeScene.storyText}`
    );
    utterance.rate = speedMultiplier === 1.5 ? 1.15 : 1.0;
    window.speechSynthesis.speak(utterance);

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
  const propPair = PROP_SPRITES[story.theme] || PROP_SPRITES.violent_confrontation;

  function jumpToScene(idx: number) {
    setPlayheadMs(idx * stepDuration);
  }

  function handleRestart() {
    setPlayheadMs(0);
    setIsPlaying(true);
  }

  const totalSec = Math.round(totalDurationMs / 1000);
  const elapsedSec = Math.min(totalSec, Math.round(playheadMs / 1000));
  const formatClock = (s: number) => `00:${String(s).padStart(2, "0")}`;

  const isPoliceStory =
    story.theme === "police_procedure" || story.theme === "court_bail";
  const isCourtOutcome = sceneIndex === 2;

  const leftSprite = isCourtOutcome
    ? frameEven
      ? JUDGE_BENCH_A
      : JUDGE_BENCH_STRIKE
    : isPoliceStory
    ? frameEven
      ? POLICE_A
      : POLICE_WRITE
    : sceneIndex === 1 && !frameEven
    ? PERSON_A_ACT
    : PERSON_A_IDLE;

  const rightSprite = isCourtOutcome
    ? PERSON_A_IDLE
    : sceneIndex === 1 && !frameEven
    ? PERSON_Z_REACT
    : PERSON_Z_IDLE;

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-purple-400/40 bg-[#0c0916] overflow-hidden shadow-lg"
    >
      {/* Top Situational Video Header */}
      <div className="px-5 md:px-6 py-4 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300 shrink-0">
            <Clapperboard className="h-4 w-4" />
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm md:text-base font-semibold text-white tracking-wide">
                {story.scenarioTitle}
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
                {isPlaying ? "PLAYING EXAMPLE" : "PAUSED"}
              </span>
            </div>
            <p className="text-xs font-mono text-neutral-400">
              {story.castLine} • Scene {sceneIndex + 1} of {scenes.length}
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="apple-glass-pill px-3.5 py-1.5 text-xs text-white bg-purple-600/35 hover:bg-purple-600/50 border-purple-400/60 flex items-center gap-1.5 cursor-pointer font-medium"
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
            onClick={handleRestart}
            className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-200 hover:text-white flex items-center gap-1.5 cursor-pointer"
            title="Replay Illustration"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={() => setSpeedMultiplier((s) => (s === 1 ? 1.5 : 1))}
            className="apple-glass-pill px-2.5 py-1.5 text-xs font-mono text-neutral-200 hover:text-white cursor-pointer"
            title="Toggle Speed"
          >
            {speedMultiplier}x
          </button>

          <button
            type="button"
            onClick={() => setVoiceEnabled((v) => !v)}
            className={`apple-glass-pill px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer ${
              voiceEnabled
                ? "bg-amber-500/25 border-amber-400/50 text-amber-200"
                : "text-neutral-200 hover:text-white"
            }`}
            title="Toggle Spoken Narration"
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

      {/* WIDESCREEN 16-BIT ANIMATED VIDEO CINEMA STAGE */}
      <div className="p-5 md:p-6 space-y-5">
        <div className="rounded-2xl border border-purple-500/35 bg-[#06040e] p-5 md:p-7 relative overflow-hidden shadow-inner space-y-5">
          {/* Pixel Arcade Backdrop Grid */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.22) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Top Bar Inside Video Frame */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/25 border border-purple-400/45 text-purple-200 uppercase tracking-wider font-semibold">
                {currentScene.chapter}
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200">
                {currentScene.actionTag}
              </span>
            </div>
            <span className="text-xs font-mono text-neutral-400">
              {formatClock(elapsedSec)} / {formatClock(totalSec)}
            </span>
          </div>

          {/* Spacious Character Speech Bubbles + 16-Bit Sprite Stage */}
          <div className="relative z-10 max-w-4xl mx-auto space-y-5">
            {/* Dialogue Bubbles Row (full readable width, zero cramping) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-purple-950/75 border border-purple-400/50 px-4 py-3 text-xs md:text-sm text-purple-50 leading-relaxed shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 block mb-1 font-semibold">
                  {currentScene.actorLeftLabel} says:
                </span>
                “{currentScene.speechLeft}”
              </div>

              <div className="rounded-xl bg-emerald-950/65 border border-emerald-400/45 px-4 py-3 text-xs md:text-sm text-emerald-50 leading-relaxed sm:text-right shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 block mb-1 font-semibold">
                  {currentScene.actorRightLabel} responds:
                </span>
                “{currentScene.speechRight}”
              </div>
            </div>

            {/* Sprites Acting Stage Floor */}
            <div className="flex items-end justify-around gap-4 px-2 sm:px-8 pt-2 pb-3 border-b-2 border-purple-500/35">
              {/* Left Character */}
              <div
                className={`flex flex-col items-center gap-2 transition-transform duration-300 ${
                  sceneIndex === 1 && !frameEven
                    ? "translate-x-2 -translate-y-0.5"
                    : "translate-x-0"
                }`}
              >
                <PixelGrid matrix={leftSprite} pixelSize={5} />
                <span className="text-xs font-mono text-purple-200 bg-black/60 border border-purple-500/30 px-3 py-0.5 rounded-full">
                  {currentScene.actorLeftLabel}
                </span>
              </div>

              {/* Animated Center Prop + Motion Conduit */}
              <div className="flex flex-col items-center justify-center gap-2 pb-3">
                <div
                  className={`transition-transform duration-300 ${
                    animFrame === 0
                      ? "-translate-x-2 scale-100"
                      : animFrame === 1
                      ? "-translate-y-1.5 scale-110"
                      : animFrame === 2
                      ? "translate-x-2 scale-100"
                      : "-translate-y-0.5 scale-105"
                  }`}
                >
                  <PixelGrid
                    matrix={frameEven ? propPair.a : propPair.b}
                    pixelSize={5.5}
                  />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/45 text-amber-200 font-semibold">
                  {currentScene.propLabel}
                </span>
              </div>

              {/* Right Character */}
              <div
                className={`flex flex-col items-center gap-2 transition-transform duration-300 ${
                  sceneIndex === 1 && !frameEven ? "-translate-y-1.5" : "translate-y-0"
                }`}
              >
                <PixelGrid matrix={rightSprite} pixelSize={5} />
                <span className="text-xs font-mono text-emerald-200 bg-black/60 border border-emerald-500/30 px-3 py-0.5 rounded-full">
                  {currentScene.actorRightLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Full Non-Truncated Video Narration Subtitle Box */}
          <div className="relative z-10 max-w-4xl mx-auto rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 block">
              Scene Subtitle
            </span>
            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed font-medium">
              {currentScene.screenCaption}
            </p>
          </div>
        </div>

        {/* Interactive Video Progress Bar & Chapter Selector */}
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
              {scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                    sceneIndex === idx
                      ? "bg-purple-500/35 border-purple-400/80 text-white font-semibold shadow-[0_0_14px_rgba(168,85,247,0.25)]"
                      : "bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {scene.chapter}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  jumpToScene((sceneIndex - 1 + scenes.length) % scenes.length)
                }
                className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                aria-label="Previous Scene"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToScene((sceneIndex + 1) % scenes.length)}
                className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                aria-label="Next Scene"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Synchronized Story Narration & Clear Legal Takeaways */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 md:p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
              {sceneIndex === 0 && <Film className="h-3.5 w-3.5" />}
              {sceneIndex === 1 && <Sparkles className="h-3.5 w-3.5 text-amber-300" />}
              {sceneIndex === 2 && <Gavel className="h-3.5 w-3.5 text-emerald-300" />}
              <span>{currentScene.chapter} — Situation Story</span>
            </div>
            <h5
              className="text-lg md:text-xl font-bold text-white font-['Times_New_Roman',_Times,_serif]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              {currentScene.headline}
            </h5>
            <p className="text-sm md:text-[15px] text-neutral-100 leading-relaxed">
              {currentScene.storyText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {currentScene.keyTakeaways.map((point, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-black/35 border border-white/10 text-xs md:text-sm text-neutral-200 leading-relaxed flex items-start gap-3"
              >
                <span className="h-6 w-6 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Scale className="h-3.5 w-3.5" />
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
