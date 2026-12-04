import React, { useEffect, useMemo, useState } from "react";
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
  AlertTriangle,
  Gavel,
  BookOpen,
} from "lucide-react";
import type { SectionMapping } from "@/lib/student-legal-library";

// ═════════════════════════════════════════════════════════════════════════════
// 16-BIT PIXEL ART PALETTE FOR STATUTORY WALKTHROUGH SCENES
// ═════════════════════════════════════════════════════════════════════════════
const PIXEL_PALETTE: Record<string, string> = {
  // Parchment, Old Colonial Tome & Wood
  O: "#92400e", // Old leather dark
  o: "#b45309", // Old leather mid
  M: "#451a03", // Dark mahogany
  P: "#fef3c7", // Parchment paper
  p: "#fde68a", // Parchment shadow

  // 2023 Digital Sanhita Codex (Violet / Cyan / Emerald)
  V: "#7c3aed", // Royal violet
  v: "#a855f7", // Bright amethyst
  L: "#e9d5ff", // Luminous lavender text
  C: "#0ea5e9", // Electric cyan
  c: "#7dd3fc", // Sky highlight
  E: "#10b981", // Emerald
  e: "#6ee7b7", // Mint highlight

  // Gold, Brass Scales & Sparks
  G: "#fbbf24", // Bright gold
  g: "#d97706", // Bronze shadow
  Y: "#fef08a", // Spark yellow
  W: "#ffffff", // Pure white highlight
  w: "#cbd5e1", // Slate silver

  // Characters (Scholar, Professor, Magistrate)
  S: "#fed7aa", // Skin
  s: "#f59e0b", // Warm shadow
  H: "#1e1b4b", // Hair dark indigo
  B: "#09090b", // Black robe
  b: "#27272a", // Charcoal fold
  T: "#f8fafc", // White advocate tabs
  K: "#0f172a", // Eye pupil
  R: "#ef4444", // Alert / Red stamp
  r: "#fca5a5", // Light red
  ".": "transparent",
};

function PixelGrid({
  matrix,
  pixelSize = 4,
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
          const fill = PIXEL_PALETTE[ch];
          if (!fill || fill === "transparent") return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 16-BIT SPRITE FRAMES (2-FRAME ANIMATED CYCLES)
// ═════════════════════════════════════════════════════════════════════════════

// Colonial Tome Sprite (2 frames: subtle page shimmer)
const SPRITE_OLD_BOOK_A = [
  "....OOOOOOOOOO..",
  "...OooooooooooO.",
  "..OoPPPPPPPPPoO.",
  "..OoPMMMMMMMPoO.",
  "..OoPPPPPPPPPoO.",
  "..OoPMMMMMPPPoO.",
  "..OoPPPPPPPPPoO.",
  "..OoPGGPPPPPPoO.",
  "..OoPGGPPPPPPoO.",
  "..OoPPPPPPPPPoO.",
  "..OoooooooooooO.",
  "...MMMMMMMMMMM..",
];

const SPRITE_OLD_BOOK_B = [
  "....OOOOOOOOOO..",
  "...OooooooooooO.",
  "..OoPPPPPPPPPoO.",
  "..OoPMMMMMMMPoO.",
  "..OoPPPPPPPPPoO.",
  "..OoPMMMMMPPPoO.",
  "..OoPYYPPPPPPoO.",
  "..OoPGGPPPPPPoO.",
  "..OoPGGPPPPPPoO.",
  "..OoPPPPPPPPPoO.",
  "..OoooooooooooO.",
  "...MMMMMMMMMMM..",
];

// 2023 Enacted Sanhita Codex (2 frames: glowing jewel energy pulse)
const SPRITE_NEW_SANHITA_A = [
  "..vvvvvvvvvvvv..",
  ".vVVVVVVVVVVVVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLvvvvvvvvLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLvGGvvLLvLVv.",
  ".vVLvGGvvLLvLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLccccccccLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVVVVVVVVVVVVv.",
  "..VVVVVVVVVVVV..",
];

const SPRITE_NEW_SANHITA_B = [
  "..cccccccccccc..",
  ".vVVVVWWWWVVVVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLccccccccLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLvYYvvLLvLVv.",
  ".vVLvGGvvLLvLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVLvvvvvvvvLVv.",
  ".vVLLLLLLLLLLVv.",
  ".vVVVVVVVVVVVVv.",
  "..VVVVVVVVVVVV..",
];

// Legal Scholar Carrying Statute Scroll (2-frame walk)
const SPRITE_SCHOLAR_A = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  "....BTTTTB....",
  "..BBBTTTTBBB..",
  ".bBBBTTvTBBP..",
  ".bBBBBTTBBPPP.",
  "..BBBBBBBBP...",
  "...BBB..BBB...",
  "...BB....BB...",
];

const SPRITE_SCHOLAR_B = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "...HHSSSSHH...",
  "...HSKSSKSH...",
  "...HSSSSSSH...",
  "....BTTTTB....",
  "..BBBTTTTBBB..",
  ".bBBBTTvTBBYY.",
  ".bBBBBTTBBPPP.",
  "..BBBBBBBBP...",
  "....BBB.BBB...",
  "....BB...BB...",
];

// Senior Mentor / Professor Explaining Ingredients (2-frame gesture)
const SPRITE_MENTOR_A = [
  "....wwwwww....",
  "...wwwwwwww...",
  "...wwSSSSww...",
  "...wGKKGGKKw..",
  "...wwSSSSww...",
  "....BTTTTB....",
  "..BBBTTTTBBB..",
  ".bBBBBTTBBBBB.",
  ".bBBBBTTBBBYY.",
  "..BBBBBBBB....",
  "..BBBBBBBB....",
  "...BB..BB.....",
];

const SPRITE_MENTOR_B = [
  "....wwwwww....",
  "...wwwwwwww...",
  "...wwSSSSww...",
  "...wGKKGGKKw..",
  "...wwSSSSww...",
  "....BTTTTB....",
  "..BBBTTTTBBB..",
  ".bBBBBTTBBBY..",
  ".bBBBBTTBBYY..",
  "..BBBBBBBB....",
  "..BBBBBBBB....",
  "...BB..BB.....",
];

// Scales of Justice (2-frame calibration tilt)
const SPRITE_SCALES_A = [
  "......GG......",
  ".....GGGG.....",
  "..GGGGGGGGGG..",
  ".G....GG....G.",
  ".G....GG....G.",
  "G.G...GG...G.G",
  "GGG...GG...GGG",
  "......GG......",
  "......GG......",
  "....GGGGGG....",
  "..gggggggggg..",
];

const SPRITE_SCALES_B = [
  "......GG......",
  ".....GGGG.....",
  ".GGGGGGGGGg...",
  "G.....GG...g..",
  "G.....GG....G.",
  "GGG...GG...G.G",
  "......GG...GGG",
  "......GG......",
  "......GG......",
  "....GGGGGG....",
  "..gggggggggg..",
];

// Cutoff Calendar / Magistrate Stamp (2-frame seal press)
const SPRITE_SAFEGUARD_A = [
  "..RRRRRRRRRR..",
  ".RWWWWWWWWWWR.",
  ".RWGGGGGGGGWR.",
  ".RWGGWWWWGGWR.",
  ".RWGWGGGGWGWR.",
  ".RWGGGGGGGGWR.",
  ".RWWWWWWWWWWR.",
  ".RWEeWWWWWWWR.",
  ".RWEEWWWWWWWR.",
  ".RWWWWWWWWWWR.",
  "..RRRRRRRRRR..",
  "....MMMMMM....",
];

const SPRITE_SAFEGUARD_B = [
  "....YYYYYY....",
  "..RRRRRRRRRR..",
  ".RWWWWWWWWWWR.",
  ".RWGGYYYYGGWR.",
  ".RWGWGGGGWGWR.",
  ".RWGGGGGGGGWR.",
  ".RWWWWWWWWWWR.",
  ".RWEEWWWWWWWR.",
  ".RWEeWWWWWWWR.",
  ".RWWWWWWWWWWR.",
  "..RRRRRRRRRR..",
  "..MMMMMMMMMM..",
];

interface WalkthroughScene {
  id: number;
  chapter: string;
  headline: string;
  narration: string;
  bulletPoints: string[];
  badgeText: string;
  accent: "purple" | "cyan" | "amber" | "emerald";
}

function buildWalkthroughScenes(item: SectionMapping): WalkthroughScene[] {
  const isModified = item.mapping_type.toLowerCase().includes("modified");
  const isExact = item.mapping_type.toLowerCase().includes("exact");

  const srcSnippet = item.src_wording
    ? item.src_wording.length > 155
      ? `${item.src_wording.slice(0, 152).trim()}...`
      : item.src_wording
    : `${item.src_act} Section ${item.src_sec} governed this subject under the pre-2024 statutory framework.`;

  const tgtSnippet = item.tgt_wording
    ? item.tgt_wording.length > 155
      ? `${item.tgt_wording.slice(0, 152).trim()}...`
      : item.tgt_wording
    : `${item.tgt_act} Section ${item.tgt_sec} re-enacts this subject under the 2023 Sanhita code.`;

  const transitionExplainer = isExact
    ? `${item.src_act} Section ${item.src_sec} translates as an Exact Equivalent into ${item.tgt_act} Section ${item.tgt_sec} ("${item.title}"), preserving the established judicial ingredients while updating section numbering.`
    : isModified
    ? `${item.src_act} Section ${item.src_sec} is structurally revised in ${item.tgt_act} Section ${item.tgt_sec} ("${item.title}"), introducing calibrated 2023 statutory modifications you must spot carefully.`
    : `${item.src_act} Section ${item.src_sec} maps with substantial continuity to ${item.tgt_act} Section ${item.tgt_sec} ("${item.title}"), modernizing phrasing for 2023 criminal practice.`;

  return [
    {
      id: 0,
      chapter: "1. Statutory Transition",
      headline: `${item.src_act} §${item.src_sec} ➔ ${item.tgt_act} §${item.tgt_sec}`,
      narration: transitionExplainer,
      badgeText: item.mapping_type,
      accent: "purple",
      bulletPoints: [
        `Former Statute: ${item.src_act} Section ${item.src_sec}`,
        `2023 Enactment: ${item.tgt_act} Section ${item.tgt_sec} — ${item.title}`,
        item.notes || `Always cite both sections in transitional moot memorials and answers.`,
      ],
    },
    {
      id: 1,
      chapter: "2. Bare Act Essence",
      headline: `How the Text Reads Side by Side`,
      narration:
        item.changes_summary ||
        `Compare the historical ${item.src_act} §${item.src_sec} wording with the updated ${item.tgt_act} §${item.tgt_sec} statutory formulation.`,
      badgeText: "Clause Breakdown",
      accent: "cyan",
      bulletPoints: [
        `Old Clause (${item.src_act} §${item.src_sec}): ${srcSnippet}`,
        `New Clause (${item.tgt_act} §${item.tgt_sec}): ${tgtSnippet}`,
      ],
    },
    {
      id: 2,
      chapter: "3. Punishment & Shifts",
      headline: "Substantive & Procedural Calibration",
      narration:
        item.punishment_comparison ||
        `Check sentence thresholds, bail classification, or evidentiary protocol shifts between ${item.src_act} §${item.src_sec} and ${item.tgt_act} §${item.tgt_sec}.`,
      badgeText: "Courtroom Impact",
      accent: "amber",
      bulletPoints: [
        `Sentencing / Penalty: ${
          item.punishment_comparison ||
          "Verify whether punishment limits or community service options were recalibrated."
        }`,
        `Key Shift: ${
          item.procedural_shift ||
          item.changes_summary ||
          "Ensure FIR, trial, or evidentiary compliance follows the 2023 framework."
        }`,
      ],
    },
    {
      id: 3,
      chapter: "4. 1 July 2024 Safeguard",
      headline: "Sec 358 BNS / Sec 531 BNSS Cutoff Rule",
      narration:
        item.transitional_note ||
        `Do not swap ${item.src_act} §${item.src_sec} for ${item.tgt_act} §${item.tgt_sec} blindly: check the date of offence or stage of proceeding against 1 July 2024.`,
      badgeText: "Mandatory Exam Check",
      accent: "emerald",
      bulletPoints: [
        `Before 1 July 2024: Offences committed or proceedings pending prior to commencement remain governed by ${item.src_act} §${item.src_sec} under Repeal & Savings.`,
        `On / After 1 July 2024: Fresh conduct and new proceedings strictly invoke ${item.tgt_act} §${item.tgt_sec}.`,
      ],
    },
  ];
}

const SCENE_DURATION_MS = 5800;

export function ConverterPixelExplainer({ item }: { item: SectionMapping }) {
  const scenes = useMemo(() => buildWalkthroughScenes(item), [item]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 1.5>(1);
  const [animFrame, setAnimFrame] = useState(0);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const stepDuration = SCENE_DURATION_MS / speedMultiplier;
  const totalDurationMs = stepDuration * scenes.length;
  const sceneIndex = Math.min(
    scenes.length - 1,
    Math.floor(playheadMs / stepDuration)
  );
  const sceneProgressPct = ((playheadMs % stepDuration) / stepDuration) * 100;

  // Reset timeline smoothly whenever user inspects a different section
  useEffect(() => {
    setPlayheadMs(0);
    setIsPlaying(true);
  }, [item.src_act, item.src_sec, item.tgt_act, item.tgt_sec]);

  // 16-bit Sprite Animation Heartbeat (every 380ms)
  useEffect(() => {
    if (!isPlaying) return;
    const spriteTimer = setInterval(() => {
      setAnimFrame((prev) => (prev + 1) % 4);
    }, 380);
    return () => clearInterval(spriteTimer);
  }, [isPlaying]);

  // Video Scrubber & Auto-Advance Loop
  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 80;
    const timer = setInterval(() => {
      setPlayheadMs((prev) => (prev + tickMs >= totalDurationMs ? 0 : prev + tickMs));
    }, tickMs);
    return () => clearInterval(timer);
  }, [isPlaying, totalDurationMs]);

  // Optional Voice Narration via Web Speech API
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (!voiceEnabled || !isPlaying) return;

    const current = scenes[sceneIndex];
    if (!current) return;

    const utterance = new SpeechSynthesisUtterance(
      `${current.chapter}. ${current.narration}`
    );
    utterance.rate = speedMultiplier === 1.5 ? 1.15 : 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [voiceEnabled, isPlaying, sceneIndex, scenes, speedMultiplier]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const currentScene = scenes[sceneIndex] || scenes[0];
  const frameEven = animFrame % 2 === 0;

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

  return (
    <div className="rounded-2xl border border-purple-400/35 bg-gradient-to-br from-[#0b0716] via-[#0f0a1e] to-[#080912] overflow-hidden shadow-[0_12px_40px_rgba(124,58,237,0.18)]">
      {/* Top Pixel Theater Chrome Bar */}
      <div className="px-4 md:px-6 py-3 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
            <Film className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white tracking-wide">
                16-Bit Animated Section Explainer
              </span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1 ${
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
                {isPlaying ? "PLAYING" : "PAUSED"}
              </span>
            </div>
            <p className="text-[11px] font-mono text-neutral-400">
              Scene {sceneIndex + 1} of {scenes.length} • {currentScene.chapter}
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="apple-glass-pill px-3 py-1.5 text-xs text-white bg-purple-600/30 hover:bg-purple-600/45 border-purple-400/50 flex items-center gap-1.5 cursor-pointer font-medium"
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
            className="apple-glass-pill px-2.5 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
            title="Restart Explainer Video"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            type="button"
            onClick={() => setSpeedMultiplier((s) => (s === 1 ? 1.5 : 1))}
            className="apple-glass-pill px-2.5 py-1.5 text-[11px] font-mono text-neutral-300 hover:text-white cursor-pointer"
            title="Toggle Playback Speed"
          >
            {speedMultiplier}x
          </button>

          <button
            type="button"
            onClick={() => setVoiceEnabled((v) => !v)}
            className={`apple-glass-pill px-2.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer ${
              voiceEnabled
                ? "bg-amber-500/25 border-amber-400/50 text-amber-200"
                : "text-neutral-300 hover:text-white"
            }`}
            title="Toggle Spoken Voice Narration"
          >
            {voiceEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{voiceEnabled ? "Voice On" : "Voice Off"}</span>
          </button>
        </div>
      </div>

      {/* Main Animated 16-Bit Stage + Synchronized Narration */}
      <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: 16-Bit Animated CRT Pixel Canvas */}
        <div className="lg:col-span-5 rounded-2xl border border-purple-500/30 bg-[#070510] p-5 relative overflow-hidden min-h-[235px] flex flex-col justify-between shadow-inner">
          {/* Retro pixel grid backdrop */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.22) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />

          {/* Scene Header Pill inside Video Screen */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-purple-500/25 border border-purple-400/40 text-purple-200 uppercase tracking-wider">
              {currentScene.badgeText}
            </span>
            <span className="text-[10px] font-mono text-neutral-400">
              {formatClock(elapsedSec)} / {formatClock(totalSec)}
            </span>
          </div>

          {/* Scene-Specific 16-Bit Sprite Choreography */}
          <div className="relative z-10 py-4 flex items-center justify-center">
            {sceneIndex === 0 && (
              <div className="w-full flex items-center justify-between gap-2 px-1">
                {/* Colonial Tome */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="px-2 py-0.5 rounded bg-amber-950/70 border border-amber-500/40 text-[10px] font-mono text-amber-200">
                    {item.src_act} §{item.src_sec}
                  </div>
                  <div className={`transition-transform duration-300 ${frameEven ? "translate-y-0" : "-translate-y-1"}`}>
                    <PixelGrid matrix={frameEven ? SPRITE_OLD_BOOK_A : SPRITE_OLD_BOOK_B} pixelSize={4.2} />
                  </div>
                </div>

                {/* Animated Scholar Carrying Scroll Bridge */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 w-1.5 rounded-sm transition-all duration-200 ${
                          animFrame === dot
                            ? "bg-amber-300 scale-125 shadow-[0_0_8px_#fbbf24]"
                            : "bg-purple-500/35"
                        }`}
                      />
                    ))}
                  </div>
                  <div
                    className={`transition-transform duration-300 ${
                      animFrame === 0
                        ? "-translate-x-2"
                        : animFrame === 1
                        ? "translate-x-0 -translate-y-1"
                        : animFrame === 2
                        ? "translate-x-2"
                        : "translate-x-0 -translate-y-1"
                    }`}
                  >
                    <PixelGrid matrix={frameEven ? SPRITE_SCHOLAR_A : SPRITE_SCHOLAR_B} pixelSize={4.2} />
                  </div>
                  <span className="text-[9px] font-mono text-purple-300 tracking-wider uppercase">
                    2023 Transition
                  </span>
                </div>

                {/* Enacted 2023 Sanhita */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-400/60 text-[10px] font-mono text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]">
                    {item.tgt_act} §{item.tgt_sec}
                  </div>
                  <div className={`transition-transform duration-300 ${frameEven ? "-translate-y-1" : "translate-y-0"}`}>
                    <PixelGrid
                      matrix={frameEven ? SPRITE_NEW_SANHITA_A : SPRITE_NEW_SANHITA_B}
                      pixelSize={4.2}
                    />
                  </div>
                </div>
              </div>
            )}

            {sceneIndex === 1 && (
              <div className="w-full flex items-center justify-around gap-3 px-2">
                <div className={`transition-transform duration-300 ${frameEven ? "translate-y-0" : "-translate-y-1"}`}>
                  <PixelGrid matrix={frameEven ? SPRITE_MENTOR_A : SPRITE_MENTOR_B} pixelSize={5} />
                </div>
                <div className="space-y-2 flex-1 max-w-[200px]">
                  <div
                    className={`px-3 py-2 rounded-xl border text-[11px] font-mono transition-all duration-300 ${
                      frameEven
                        ? "bg-sky-500/20 border-sky-400/70 text-sky-100 scale-[1.02]"
                        : "bg-white/[0.04] border-white/15 text-neutral-300"
                    }`}
                  >
                    <span className="text-[9px] uppercase text-sky-300 block">Old Rule</span>
                    {item.src_act} Sec. {item.src_sec}
                  </div>
                  <div
                    className={`px-3 py-2 rounded-xl border text-[11px] font-mono transition-all duration-300 ${
                      !frameEven
                        ? "bg-purple-500/25 border-purple-400/80 text-purple-100 scale-[1.02]"
                        : "bg-white/[0.04] border-white/15 text-neutral-300"
                    }`}
                  >
                    <span className="text-[9px] uppercase text-purple-300 block">New Sanhita</span>
                    {item.tgt_act} Sec. {item.tgt_sec}
                  </div>
                </div>
              </div>
            )}

            {sceneIndex === 2 && (
              <div className="w-full flex items-center justify-around gap-4 px-2">
                <div className="flex flex-col items-center gap-2">
                  <div className={`transition-transform duration-300 ${frameEven ? "scale-100" : "scale-105"}`}>
                    <PixelGrid matrix={frameEven ? SPRITE_SCALES_A : SPRITE_SCALES_B} pixelSize={5.4} />
                  </div>
                  <span className="text-[10px] font-mono text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2.5 py-0.5 rounded">
                    ⚖ Calibration Check
                  </span>
                </div>
                <div className="space-y-2 max-w-[180px]">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-[11px] text-amber-100">
                    <div className="font-mono text-[9px] uppercase text-amber-300 mb-0.5">
                      Bench / Penalty Shift
                    </div>
                    <div className="font-semibold line-clamp-2">{item.mapping_type}</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
                    <Gavel className="h-3 w-3 text-amber-400 shrink-0" />
                    <span>Sentence &amp; Procedure Audit</span>
                  </div>
                </div>
              </div>
            )}

            {sceneIndex === 3 && (
              <div className="w-full flex items-center justify-around gap-3 px-2">
                <div className={`transition-transform duration-300 ${frameEven ? "translate-y-0" : "-translate-y-1.5"}`}>
                  <PixelGrid matrix={frameEven ? SPRITE_SAFEGUARD_A : SPRITE_SAFEGUARD_B} pixelSize={5} />
                </div>
                <div className="space-y-2 flex-1 max-w-[210px]">
                  <div className="px-3 py-1.5 rounded-lg bg-amber-950/60 border border-amber-500/50 text-[10px] font-mono text-amber-200">
                    <span className="text-amber-400 font-bold">Pre-1 July 2024:</span> Stay on {item.src_act} §{item.src_sec}
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-[10px] font-mono text-emerald-200">
                    <span className="text-emerald-400 font-bold">From 1 July 2024:</span> Apply {item.tgt_act} §{item.tgt_sec}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Animated Retro Subtitle Bar */}
          <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span className="truncate">{item.title}</span>
            <span className="text-purple-300 shrink-0 ml-2">16-BIT ENGINE</span>
          </div>
        </div>

        {/* Right: Synchronized Narration & Visual Key Takeaways */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
              {sceneIndex === 0 && <BookOpen className="h-3.5 w-3.5" />}
              {sceneIndex === 1 && <Sparkles className="h-3.5 w-3.5 text-sky-300" />}
              {sceneIndex === 2 && <Scale className="h-3.5 w-3.5 text-amber-300" />}
              {sceneIndex === 3 && <AlertTriangle className="h-3.5 w-3.5 text-emerald-300" />}
              <span>{currentScene.chapter}</span>
            </div>
            <h5
              className="text-lg md:text-xl font-bold text-white font-['Times_New_Roman',_Times,_serif]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              {currentScene.headline}
            </h5>
            <p className="text-xs md:text-sm text-neutral-200 leading-relaxed">
              {currentScene.narration}
            </p>
          </div>

          <div className="space-y-2">
            {currentScene.bulletPoints.map((point, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300 leading-relaxed flex items-start gap-2.5"
              >
                <span className="h-5 w-5 rounded-md bg-purple-500/20 border border-purple-400/40 text-purple-200 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  {idx + 1}
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Timeline & Chapter Scrubber */}
      <div className="px-4 md:px-6 pb-4 pt-1 space-y-3">
        {/* Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-400 transition-all duration-100"
            style={{
              width: `${((sceneIndex + sceneProgressPct / 100) / scenes.length) * 100}%`,
            }}
          />
        </div>

        {/* Chapter Pills + Step Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToScene(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer border ${
                  sceneIndex === idx
                    ? "bg-purple-500/30 border-purple-400/70 text-white font-semibold"
                    : "bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white hover:bg-white/[0.07]"
                }`}
              >
                {scene.chapter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                jumpToScene((sceneIndex - 1 + scenes.length) % scenes.length)
              }
              className="apple-glass-pill p-1.5 text-neutral-300 hover:text-white cursor-pointer"
              aria-label="Previous Scene"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => jumpToScene((sceneIndex + 1) % scenes.length)}
              className="apple-glass-pill p-1.5 text-neutral-300 hover:text-white cursor-pointer"
              aria-label="Next Scene"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
