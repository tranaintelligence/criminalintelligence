import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type * as PhaserTypes from "phaser";
import {
  BookOpen,
  Check,
  DoorOpen,
  FileText,
  Gavel,
  Map,
  Play,
  RotateCcw,
  Settings,
  Shield,
  X,
} from "lucide-react";
import type { SimulationTemplate } from "@/lib/student-legal-library";

type GameEvent = {
  step: number;
  nearby: string | null;
  paused: boolean;
  position: { x: number; y: number };
};

type GameProgress = { step: number; x: number; y: number };
const SAVE_KEY = "trana_moot_court_phase1_v1";
const OBJECTIVES = [
  "Enter the courtroom through the main doors",
  "Move to the petitioner’s counsel table",
  "Visit the Court Registry",
  "Review the fictional case file",
  "Approach the Judge’s Bench",
  "Receive the preliminary hearing instructions",
];

const AREAS = [
  {
    id: "petitioner",
    label: "Petitioner’s Counsel Table",
    x: 355,
    y: 437,
    w: 170,
    h: 80,
    color: 0xa78bfa,
  },
  { id: "respondent", label: "Respondent’s Table", x: 770, y: 444, w: 170, h: 82, color: 0xfb7185 },
  { id: "witness", label: "Witness Box", x: 555, y: 488, w: 110, h: 70, color: 0x38bdf8 },
  { id: "registry", label: "Court Registry", x: 1000, y: 375, w: 116, h: 92, color: 0xfbbf24 },
  { id: "judge", label: "Judge’s Bench", x: 555, y: 290, w: 270, h: 86, color: 0xfbbf24 },
  { id: "entrance", label: "Court Entrance", x: 600, y: 641, w: 180, h: 62, color: 0x34d399 },
];

export interface MootCourtGameProps {
  caseTemplate?: SimulationTemplate;
  onExit: () => void;
}

function drawCourtroom(scene: PhaserTypes.Scene) {
  const g = scene.add.graphics();
  // Deep timber wall and high court panelling.
  g.fillGradientStyle(0x281b25, 0x281b25, 0x100e18, 0x100e18, 1);
  g.fillRect(0, 0, 1200, 360);
  g.fillStyle(0x4d2a23, 1);
  g.fillRect(0, 225, 1200, 142);
  g.lineStyle(5, 0x8e5941, 0.9);
  for (let x = 20; x < 1200; x += 82) {
    g.strokeRect(x, 235, 70, 122);
    g.lineBetween(x + 8, 246, x + 62, 246);
  }
  // Stained-glass windows and arch frames.
  for (const x of [105, 420, 780, 1095]) {
    g.fillStyle(0x17243a, 1);
    g.fillRoundedRect(x - 44, 34, 88, 148, 42);
    g.lineStyle(7, 0x9c6548, 1);
    g.strokeRoundedRect(x - 44, 34, 88, 148, 42);
    const pane = [0x45a2b5, 0xd9ae57, 0x6b5ba5, 0xc36f58, 0x8bbf9a, 0xd8d1aa];
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 3; col++) {
        g.fillStyle(pane[(row * 3 + col) % pane.length] ?? 0x45a2b5, 0.9);
        g.fillRect(x - 34 + col * 23, 48 + row * 24, 18, 19);
      }
    g.lineStyle(3, 0x512f2a, 1);
    g.lineBetween(x, 38, x, 179);
    g.lineBetween(x - 42, 108, x + 42, 108);
  }
  // Shelves at the edges, rows of colorful legal volumes.
  for (const x0 of [12, 1128]) {
    g.fillStyle(0x301912, 1);
    g.fillRect(x0, 189, 60, 165);
    for (let row = 0; row < 3; row++) {
      g.fillStyle(0xa46a45, 1);
      g.fillRect(x0, 231 + row * 43, 60, 4);
      for (let i = 0; i < 7; i++) {
        g.fillStyle(
          [0x4b6b8d, 0x9b6044, 0xb8934e, 0x445b58, 0x8a4a54][(i + row) % 5] ?? 0x4b6b8d,
          1,
        );
        g.fillRect(x0 + 4 + i * 8, 203 + row * 43, 6, 28);
      }
    }
  }
  // Isometric tiled floor.
  g.fillStyle(0x4b3540, 1);
  g.fillRect(0, 360, 1200, 360);
  for (let row = 0; row < 17; row++)
    for (let col = -2; col < 20; col++) {
      const cx = 600 + (col - row) * 42;
      const cy = 372 + (col + row) * 20;
      if (cx < -45 || cx > 1245 || cy > 720) continue;
      const base = (row + col) % 4 === 0 ? 0x927b77 : (row + col) % 3 === 0 ? 0x806b71 : 0x9d8884;
      g.fillStyle(base, 1);
      g.lineStyle(1, 0xc5a89a, 0.42);
      g.beginPath();
      g.moveTo(cx, cy - 20);
      g.lineTo(cx + 42, cy);
      g.lineTo(cx, cy + 20);
      g.lineTo(cx - 42, cy);
      g.closePath();
      g.fillPath();
      g.strokePath();
    }
  // A carpet leads up from the well of the court.
  g.fillStyle(0x762f35, 1);
  g.fillPoints(
    [
      { x: 514, y: 393 },
      { x: 686, y: 393 },
      { x: 765, y: 600 },
      { x: 435, y: 600 },
    ],
    true,
  );
  g.lineStyle(3, 0xc39455, 0.95);
  g.strokePoints(
    [
      { x: 514, y: 393 },
      { x: 686, y: 393 },
      { x: 765, y: 600 },
      { x: 435, y: 600 },
    ],
    true,
  );
  // Columns with gold capitals.
  for (const x of [285, 915]) {
    g.fillStyle(0x5c4c55, 1);
    g.fillRect(x - 23, 76, 46, 291);
    g.fillStyle(0x93828a, 1);
    g.fillRect(x - 14, 80, 28, 281);
    g.fillStyle(0xceb17b, 1);
    g.fillRect(x - 30, 70, 60, 13);
    g.fillRect(x - 29, 359, 58, 12);
    g.fillStyle(0xb29aa0, 1);
    g.fillRect(x - 22, 83, 5, 270);
  }
  // Indian emblem, motto plate and flags.
  g.fillStyle(0xc49a49, 1);
  g.fillCircle(600, 211, 25);
  g.fillCircle(600, 211, 18);
  g.fillStyle(0x32251b, 1);
  g.fillCircle(600, 211, 8);
  g.fillStyle(0x251b1b, 1);
  g.fillRoundedRect(514, 239, 172, 40, 4);
  g.lineStyle(2, 0xc9a663, 1);
  g.strokeRoundedRect(514, 239, 172, 40, 4);
  scene.add
    .text(600, 258, "HIGH COURT • TRANA MOOT", {
      fontFamily: "Georgia",
      fontSize: "12px",
      color: "#f5dca5",
      fontStyle: "bold",
    })
    .setOrigin(0.5);
  for (const x of [465, 735]) {
    g.lineStyle(3, 0xd0b371, 1);
    g.lineBetween(x, 178, x, 317);
    g.fillStyle(0xf28c37, 1);
    g.fillRect(x + 3, 184, 25, 12);
    g.fillStyle(0xf1e8d2, 1);
    g.fillRect(x + 3, 196, 25, 12);
    g.fillStyle(0x378b5a, 1);
    g.fillRect(x + 3, 208, 25, 12);
    g.lineStyle(1, 0x5576a4, 1);
    g.strokeCircle(x + 15, 202, 3);
  }
  // Raised judge's dais and furniture.
  g.fillStyle(0x241718, 1);
  g.fillPoints(
    [
      { x: 420, y: 314 },
      { x: 780, y: 314 },
      { x: 824, y: 345 },
      { x: 376, y: 345 },
    ],
    true,
  );
  g.fillStyle(0x693927, 1);
  g.fillRect(390, 312, 420, 34);
  g.fillStyle(0xc08c53, 1);
  g.fillRect(390, 312, 420, 5);
  g.fillRect(396, 347, 408, 12);
  // Counsel desks are rendered as isometric blocks.
  drawDesk(g, 365, 430, 180, 60);
  drawDesk(g, 835, 438, 180, 60);
  drawDesk(g, 1060, 364, 126, 48);
  // Witness enclosure.
  g.fillStyle(0x552c20, 1);
  g.fillPoints(
    [
      { x: 554, y: 480 },
      { x: 646, y: 480 },
      { x: 665, y: 500 },
      { x: 535, y: 500 },
    ],
    true,
  );
  g.fillStyle(0x9a6542, 1);
  g.fillRect(542, 491, 10, 62);
  g.fillRect(650, 493, 10, 60);
  g.fillRect(542, 546, 118, 8);
  for (let x = 556; x < 648; x += 13) g.fillRect(x, 500, 4, 49);
  // Audience benches and small spectator silhouettes.
  for (const y of [382, 408]) {
    g.fillStyle(0x4c2524, 1);
    g.fillRect(80, y, 190, 12);
    g.fillRect(930, y, 190, 12);
    for (let i = 0; i < 7; i++) {
      const colors = [0x263448, 0x6a4254, 0x597263, 0x9b7043];
      g.fillStyle(colors[i % colors.length] ?? 0x263448, 1);
      g.fillRect(91 + i * 24, y - 14, 12, 13);
      g.fillStyle(0xd8ae88, 1);
      g.fillRect(94 + i * 24, y - 22, 7, 8);
      g.fillStyle(colors[(i + 2) % colors.length] ?? 0x263448, 1);
      g.fillRect(943 + i * 24, y - 14, 12, 13);
      g.fillStyle(0xd8ae88, 1);
      g.fillRect(946 + i * 24, y - 22, 7, 8);
    }
  }
  // Entrance opening and doors.
  g.fillStyle(0x100d15, 1);
  g.fillRoundedRect(530, 330, 140, 42, 10);
  g.fillStyle(0x6a3d2d, 1);
  g.fillRect(530, 330, 8, 42);
  g.fillRect(662, 330, 8, 42);
  // Public entrance at the near edge of the isometric floor.
  g.fillStyle(0x201617, 1);
  g.fillRoundedRect(520, 604, 160, 72, 10);
  g.lineStyle(4, 0x9a6847, 1);
  g.strokeRoundedRect(520, 604, 160, 72, 10);
  g.fillStyle(0x593126, 1);
  g.fillRect(532, 617, 65, 56);
  g.fillRect(603, 617, 65, 56);
  g.lineStyle(3, 0xbe915e, 1);
  g.strokeRect(539, 623, 51, 43);
  g.strokeRect(610, 623, 51, 43);
  g.fillStyle(0xe0bb6e, 1);
  g.fillCircle(586, 646, 3);
  g.fillCircle(614, 646, 3);
}

function drawDesk(g: PhaserTypes.GameObjects.Graphics, x: number, y: number, w: number, h: number) {
  g.fillStyle(0x321d19, 1);
  g.fillPoints(
    [
      { x: x - w / 2, y },
      { x, y: y - 20 },
      { x: x + w / 2, y },
      { x, y: y + 20 },
    ],
    true,
  );
  g.fillStyle(0x75412e, 1);
  g.fillRect(x - w / 2, y, w, h);
  g.fillStyle(0x9f6843, 1);
  g.fillRect(x - w / 2, y, w, 7);
  g.lineStyle(2, 0x301916, 1);
  for (let i = 0; i < 4; i++) g.strokeRect(x - w / 2 + 8 + i * (w / 4), y + 14, w / 4 - 16, h - 22);
  g.fillStyle(0xd7c09a, 1);
  g.fillRect(x - 36, y - 10, 29, 14);
  g.fillStyle(0x323b4d, 1);
  g.fillRect(x + 15, y - 14, 30, 18);
  g.fillStyle(0xb4a488, 1);
  g.fillRect(x - 33, y - 8, 24, 2);
}

function addDepthSortedFurniture(scene: PhaserTypes.Scene) {
  const desks = [
    { x: 365, y: 430, w: 180, h: 60 },
    { x: 835, y: 438, w: 180, h: 60 },
    { x: 1060, y: 364, w: 126, h: 48 },
  ];
  for (const desk of desks) {
    const layer = scene.add.graphics().setDepth(desk.y + desk.h + 1);
    drawDesk(layer, desk.x, desk.y, desk.w, desk.h);
  }
  const witnessRail = scene.add.graphics().setDepth(558);
  witnessRail.fillStyle(0x9a6542, 1);
  witnessRail.fillRect(542, 491, 10, 62);
  witnessRail.fillRect(650, 493, 10, 60);
  witnessRail.fillRect(542, 546, 118, 8);
  for (let x = 556; x < 648; x += 13) witnessRail.fillRect(x, 500, 4, 49);
}

function makePlayerTexture(scene: PhaserTypes.Scene) {
  const g = scene.make.graphics({ x: 0, y: 0 });
  // 24×34 low-resolution advocate with black robe, white neck band and purple file.
  g.fillStyle(0x191723, 1);
  g.fillRect(8, 1, 11, 6);
  g.fillRect(5, 5, 16, 6);
  g.fillStyle(0xc88968, 1);
  g.fillRect(7, 7, 13, 10);
  g.fillStyle(0x211d29, 1);
  g.fillRect(6, 16, 15, 15);
  g.fillRect(4, 27, 7, 7);
  g.fillRect(16, 27, 7, 7);
  g.fillStyle(0xf2e9d8, 1);
  g.fillRect(11, 15, 5, 6);
  g.fillStyle(0x9e6bf0, 1);
  g.fillRect(17, 22, 6, 8);
  g.fillStyle(0x131019, 1);
  g.fillRect(8, 9, 2, 2);
  g.fillRect(16, 9, 2, 2);
  g.generateTexture("moot-advocate", 24, 36);
  g.destroy();
}

function makeCourtierTexture(scene: PhaserTypes.Scene, key: string, robe: number) {
  const g = scene.make.graphics({ x: 0, y: 0 });
  g.fillStyle(0x191520, 1);
  g.fillRect(8, 1, 16, 8);
  g.fillRect(5, 6, 22, 7);
  g.fillStyle(0xb8785e, 1);
  g.fillRect(8, 8, 16, 13);
  g.fillStyle(0x241d27, 1);
  g.fillRect(7, 20, 18, 17);
  g.fillStyle(robe, 1);
  g.fillRect(4, 24, 24, 20);
  g.fillRect(2, 40, 10, 6);
  g.fillRect(20, 40, 10, 6);
  g.fillStyle(0xf3ead8, 1);
  g.fillRect(13, 20, 6, 9);
  g.fillStyle(0x17131b, 1);
  g.fillRect(10, 12, 2, 2);
  g.fillRect(20, 12, 2, 2);
  g.generateTexture(key, 32, 48);
  g.destroy();
}

export function MootCourtGame({ caseTemplate, onExit }: MootCourtGameProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<PhaserTypes.Game | null>(null);
  const controlsRef = useRef({ x: 0, y: 0 });
  const [event, setEvent] = useState<GameEvent>({
    step: 0,
    nearby: null,
    paused: false,
    position: { x: 600, y: 654 },
  });
  const [panel, setPanel] = useState<"none" | "case" | "settings" | "reference">("none");
  const [dialogue, setDialogue] = useState("");
  const [booted, setBooted] = useState(false);
  const stepRef = useRef(0);
  const eventRef = useRef(event);
  eventRef.current = event;
  stepRef.current = event.step;

  const update = useCallback((next: GameEvent) => setEvent(next), []);

  useEffect(() => {
    let disposed = false;
    let bootTimeout: number | undefined;
    async function mount() {
      if (!hostRef.current) return;
      try {
        const Phaser = await import("phaser");
        if (disposed || !hostRef.current) return;
        const saved = (() => {
          try {
            return JSON.parse(localStorage.getItem(SAVE_KEY) || "null") as GameProgress | null;
          } catch {
            return null;
          }
        })();
        const initial = {
          step: Math.min(6, Math.max(0, saved?.step || 0)),
          x: saved?.x || 600,
          y: saved?.y || 678,
        };
        class CourtroomScene extends Phaser.Scene {
          player!: PhaserTypes.GameObjects.Image;
          keys: Record<string, PhaserTypes.Input.Keyboard.Key | undefined> = {};
          currentStep = initial.step;
          position = { x: initial.x, y: initial.y };
          nearby: string | null = null;
          areaHighlights = new globalThis.Map<string, PhaserTypes.GameObjects.Graphics>();
          colliders = [
            { x: 555, y: 325, w: 90, h: 46 },
            { x: 365, y: 430, w: 140, h: 54 },
            { x: 835, y: 438, w: 140, h: 58 },
            { x: 1060, y: 364, w: 100, h: 54 },
            { x: 555, y: 483, w: 100, h: 70 },
            { x: 285, y: 190, w: 55, h: 170 },
            { x: 915, y: 190, w: 55, h: 170 },
          ];
          lastSent = 0;
          lastSaved = 0;
          speakingUntil = 0;
          constructor() {
            super("MootCourtScene");
          }
          create() {
            this.cameras.main.setBackgroundColor("#15111a");
            drawCourtroom(this);
            addDepthSortedFurniture(this);
            makePlayerTexture(this);
            makeCourtierTexture(this, "moot-judge", 0x17131a);
            makeCourtierTexture(this, "moot-opposition", 0x252b42);
            makeCourtierTexture(this, "moot-clerk", 0x324457);
            this.add.image(600, 313, "moot-judge").setOrigin(0.5, 0.9).setDepth(313);
            this.add.image(846, 430, "moot-opposition").setOrigin(0.5, 0.9).setDepth(430);
            this.add.image(1060, 355, "moot-clerk").setOrigin(0.5, 0.9).setDepth(355);
            this.add.image(600, 486, "moot-clerk").setOrigin(0.5, 0.9).setDepth(486).setScale(0.78);
            this.player = this.add
              .image(this.position.x, this.position.y, "moot-advocate")
              .setOrigin(0.5, 0.9)
              .setDepth(this.position.y);
            this.keys = (this.input.keyboard?.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT,E,I,ESC") ||
              {}) as Record<string, PhaserTypes.Input.Keyboard.Key | undefined>;
            this.input.keyboard?.on("keydown-E", () => this.interact());
            this.input.keyboard?.on("keydown-I", () => this.game.events.emit("game-open-case"));
            this.input.keyboard?.on("keydown-ESC", () => this.game.events.emit("game-pause"));
            for (const area of AREAS) {
              const highlight = this.add.graphics().setDepth(12).setAlpha(0.12);
              highlight.lineStyle(3, area.color, 0.95);
              highlight.strokeRoundedRect(
                area.x - area.w / 2,
                area.y - area.h / 2,
                area.w,
                area.h,
                12,
              );
              this.areaHighlights.set(area.id, highlight);
              const zone = this.add
                .zone(area.x, area.y, area.w, area.h)
                .setInteractive({ useHandCursor: true });
              zone.on("pointerdown", () => {
                const d = Phaser.Math.Distance.Between(
                  this.position.x,
                  this.position.y,
                  area.x,
                  area.y,
                );
                if (d < 175) this.activate(area.id);
                else
                  this.game.events.emit(
                    "game-dialogue",
                    `Walk closer to the ${area.label.toLowerCase()} to interact.`,
                  );
              });
              const label = this.add
                .text(area.x, area.y - area.h / 2 - 14, area.label, {
                  fontFamily: "Arial",
                  fontSize: "12px",
                  color: "#f8f2e9",
                  backgroundColor: "#20142bea",
                  padding: { x: 8, y: 5 },
                  stroke: "#8e62d7",
                  strokeThickness: 1,
                })
                .setOrigin(0.5)
                .setDepth(800);
              label.setInteractive({ useHandCursor: true }).on("pointerdown", () => {
                const d = Phaser.Math.Distance.Between(
                  this.position.x,
                  this.position.y,
                  area.x,
                  area.y,
                );
                if (d < 175) this.activate(area.id);
                else
                  this.game.events.emit(
                    "game-dialogue",
                    `Walk closer to the ${area.label.toLowerCase()} to interact.`,
                  );
              });
            }
            this.game.events.on("game-joystick", (value: { x: number; y: number }) => {
              controlsRef.current = value;
            });
            this.game.events.on("game-interact", () => this.interact());
            this.game.events.on("game-resume", () => {
              this.scene.resume();
            });
            this.game.events.on("game-restart", () => {
              this.currentStep = 0;
              this.position = { x: 600, y: 678 };
              this.player.setPosition(this.position.x, this.position.y);
              this.nearby = null;
              this.publish(true);
            });
            this.publish(true);
            this.game.events.emit("game-booted");
          }
          publish(force = false) {
            const now = performance.now();
            if (!force && now - this.lastSent < 120) return;
            this.lastSent = now;
            this.game.events.emit("game-state", {
              step: this.currentStep,
              nearby: this.nearby,
              paused: !this.scene.isActive(),
              position: this.position,
            } satisfies GameEvent);
          }
          activate(id: string) {
            const copy: Record<string, string> = {
              petitioner:
                "Counsel’s table is ready. Review the case record and frame your submissions around the facts provided.",
              respondent:
                "Opposing counsel’s table. This area is for studying the other side’s position and preparing a response.",
              witness:
                "Witness box. Prepare a clear, relevant examination plan. Questions should remain within the fictional case record.",
              registry:
                "Court Registry: the fictional case file is available. Review the facts, procedural history, issues and requested relief.",
              judge:
                "The Presiding Judge welcomes counsel. Approach with your appearance and be ready to state the relief you seek.",
              entrance:
                "You are at the courtroom entrance. Use the lobby control to leave the practice scene.",
            };
            this.game.events.emit("game-interaction", id);
            this.speakingUntil = performance.now() + 650;
            this.tweens.add({
              targets: this.player,
              scaleY: 1.08,
              duration: 100,
              yoyo: true,
              repeat: 1,
            });
            this.game.events.emit(
              "game-dialogue",
              id === "judge" && this.currentStep >= 5
                ? "The Court receives counsel’s appearance. This fictional exercise will proceed to opening submissions when you return to the Case Simulator."
                : copy[id] || "The courtroom is ready.",
            );
            if (id === "registry" && this.currentStep >= 2) this.game.events.emit("game-open-case");
            if (id === "judge" && this.currentStep >= 5) this.completeStep(6);
          }
          interact() {
            if (!this.nearby) {
              this.game.events.emit(
                "game-dialogue",
                "Move closer to a highlighted courtroom area, then press E to interact.",
              );
              return;
            }
            this.activate(this.nearby);
          }
          completeStep(step: number) {
            if (step <= this.currentStep) return;
            this.currentStep = Math.min(step, 6);
            try {
              localStorage.setItem(
                SAVE_KEY,
                JSON.stringify({
                  step: this.currentStep,
                  x: this.position.x,
                  y: this.position.y,
                } satisfies GameProgress),
              );
            } catch {
              // Progress persistence is optional when browser storage is unavailable.
            }
            this.publish(true);
            this.game.events.emit("game-step-complete", this.currentStep);
          }
          override update(_time: number, delta: number) {
            if (this.keys["ESC"]?.isDown) return;
            const keyX =
              Number(this.keys["D"]?.isDown || this.keys["RIGHT"]?.isDown) -
              Number(this.keys["A"]?.isDown || this.keys["LEFT"]?.isDown);
            const keyY =
              Number(this.keys["S"]?.isDown || this.keys["DOWN"]?.isDown) -
              Number(this.keys["W"]?.isDown || this.keys["UP"]?.isDown);
            const joy = controlsRef.current;
            // Keyboard directions are converted from isometric map axes to screen coordinates.
            let vx = (keyX - keyY) * 0.707 + joy.x;
            let vy = (keyX + keyY) * 0.5 + joy.y;
            const mag = Math.hypot(vx, vy);
            if (mag > 1) {
              vx /= mag;
              vy /= mag;
            }
            const speed = 195 * Math.min(delta / 1000, 0.04);
            const nextX = Phaser.Math.Clamp(this.position.x + vx * speed, 92, 1108);
            const nextY = Phaser.Math.Clamp(this.position.y + vy * speed, 373, 694);
            const blocked = (x: number, y: number) =>
              this.colliders.some(
                (box) =>
                  x > box.x - box.w / 2 - 11 &&
                  x < box.x + box.w / 2 + 11 &&
                  y > box.y - box.h / 2 - 14 &&
                  y < box.y + box.h / 2 + 14,
              );
            if (!blocked(nextX, this.position.y)) this.position.x = nextX;
            if (!blocked(this.position.x, nextY)) this.position.y = nextY;
            this.player.setPosition(this.position.x, this.position.y).setDepth(this.position.y);
            this.player.setScale(vx < 0 ? -1 : 1, 1);
            // Small footstep/bobbing animation while walking; idle breathing otherwise.
            const moving = mag > 0.1;
            this.player.y += moving ? Math.sin(_time / 55) * 1.2 : Math.sin(_time / 420) * 0.35;
            if (this.speakingUntil > _time) this.player.setTint(0xffe4a8);
            else this.player.clearTint();
            let closest: string | null = null;
            let closestD = 150;
            for (const area of AREAS) {
              const d = Phaser.Math.Distance.Between(
                this.position.x,
                this.position.y,
                area.x,
                area.y,
              );
              if (d < closestD) {
                closest = area.id;
                closestD = d;
              }
            }
            if (closest !== this.nearby) this.nearby = closest;
            for (const [id, highlight] of this.areaHighlights) {
              highlight.setAlpha(id === this.nearby ? 0.82 : 0.12);
            }
            if (this.currentStep === 0 && this.position.y < 610) this.completeStep(1);
            if (
              this.currentStep === 1 &&
              Phaser.Math.Distance.Between(this.position.x, this.position.y, 430, 452) < 112
            )
              this.completeStep(2);
            if (this.currentStep === 4 && this.nearby === "judge") this.completeStep(5);
            if (this.currentStep < 2 && this.nearby) this.nearby = null;
            this.publish();
            if (_time - this.lastSaved > 1100) {
              this.lastSaved = _time;
              try {
                localStorage.setItem(
                  SAVE_KEY,
                  JSON.stringify({
                    step: this.currentStep,
                    x: this.position.x,
                    y: this.position.y,
                  } satisfies GameProgress),
                );
              } catch {
                // Keep the mission playable when storage is disabled.
              }
            }
          }
        }
        const game = new Phaser.Game({
          type: Phaser.AUTO,
          parent: hostRef.current,
          width: 1200,
          height: 720,
          backgroundColor: "#15111a",
          pixelArt: true,
          antialias: false,
          scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
            width: 1200,
            height: 720,
          },
          render: { pixelArt: true, antialias: false, roundPixels: true },
          scene: [CourtroomScene],
        });
        gameRef.current = game;
        bootTimeout = window.setTimeout(() => setBooted(true), 650);
        const events = game.events;
        events.on("game-state", update);
        events.on("game-booted", () => setBooted(true));
        events.on("game-dialogue", setDialogue);
        events.on("game-open-case", () => setPanel("case"));
        events.on("game-pause", () => {
          setPanel((current) => (current === "settings" ? "none" : "settings"));
          game.scene.getScene("MootCourtScene")?.scene.pause();
        });
        events.on("game-step-complete", (step: number) => {
          setEvent((old) => ({ ...old, step }));
        });
        events.on("game-interaction", (id: string) => {
          if (id === "registry" && stepRef.current === 2) {
            const scene = game.scene.getScene("MootCourtScene") as CourtroomScene;
            scene.completeStep(3);
          }
        });
      } catch (error) {
        console.error("Could not start the Phaser courtroom", error);
        setBooted(true);
        setDialogue(
          "The courtroom game could not load in this browser. Reload the page or use the Case Simulator below.",
        );
      }
    }
    void mount();
    return () => {
      disposed = true;
      if (bootTimeout !== undefined) window.clearTimeout(bootTimeout);
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [update]);

  useEffect(() => {
    const caseReviewed = (ev: Event) => {
      const scene = gameRef.current?.scene?.getScene("MootCourtScene") as
        { completeStep?: (step: number) => void } | undefined;
      if (eventRef.current.step === 3) scene?.completeStep?.(4);
      setPanel("none");
      setDialogue(
        "Case file reviewed. The material facts are now on the record. Next, approach the Judge’s Bench.",
      );
    };
    window.addEventListener("moot-case-reviewed", caseReviewed);
    return () => window.removeEventListener("moot-case-reviewed", caseReviewed);
  }, []);

  const interact = () => gameRef.current?.events?.emit("game-interact");
  const pause = () => {
    setPanel((current) => (current === "settings" ? "none" : "settings"));
    gameRef.current?.scene?.getScene("MootCourtScene")?.scene.pause();
  };
  const resume = () => {
    setPanel("none");
    gameRef.current?.events?.emit("game-resume");
  };
  const joystickStart = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    joystickMove(e);
  };
  const joystickMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.buttons === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const next = {
      x: Math.max(-1, Math.min(1, dx / length)),
      y: Math.max(-1, Math.min(1, dy / length)),
    };
    controlsRef.current = next;
    gameRef.current?.events?.emit("game-joystick", next);
  };
  const joystickEnd = () => {
    controlsRef.current = { x: 0, y: 0 };
    gameRef.current?.events?.emit("game-joystick", controlsRef.current);
  };

  const filename = caseTemplate?.title || "Aarav Mehta v. State of Dakshin Pradesh";
  const facts = caseTemplate?.facts || [
    "Aarav Mehta challenges a district order that restricts access to a public records office.",
    "The order was issued after a short notice period and gives limited reasons.",
    "The petitioner seeks a narrowly tailored interim direction and a reasoned review.",
  ];

  return (
    <section
      className="overflow-hidden rounded-3xl border border-violet-400/35 bg-[#100d17]/95 shadow-[0_24px_80px_rgba(0,0,0,.55)]"
      aria-label="Playable TRANA moot courtroom"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17121e] px-4 py-3 md:px-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-amber-300/50 bg-amber-400/10 text-amber-200">
            <ScaleIcon />
          </div>
          <div>
            <div className="font-serif text-lg font-semibold text-white">TRANA MOOT COURT</div>
            <div className="text-xs text-neutral-400">
              Mission: Enter the courtroom · Fictional practice exercise
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1.5 text-amber-100">
            ★ Practice score: not scored
          </span>
          <span className="rounded-full border border-violet-300/25 bg-violet-300/10 px-3 py-1.5 text-violet-100">
            Level 1 · Novice Advocate · 0 XP
          </span>
          <button
            onClick={pause}
            className="rounded-lg border border-white/15 p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Pause and settings"
          >
            <Settings size={17} />
          </button>
          <button
            onClick={onExit}
            className="rounded-lg border border-white/15 p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Exit courtroom"
          >
            <DoorOpen size={17} />
          </button>
        </div>
      </div>

      <div className="relative overflow-x-auto bg-[#17111b]">
        <div className="pointer-events-none absolute left-3 top-3 z-10 w-[150px] rounded-xl border border-violet-300/30 bg-[#100c18]/90 p-2 text-[10px] shadow-lg backdrop-blur-sm sm:left-5 sm:top-5 sm:w-[245px] sm:p-3 sm:text-xs">
          <div className="flex items-center gap-2 text-violet-100">
            <Gavel size={15} />
            <strong>CASE FILE · FICTIONAL</strong>
          </div>
          <p className="mt-1 font-serif text-sm text-white">{filename}</p>
          <p className="mt-1 text-neutral-400">Dakshin Pradesh High Court · Moot 01/2026</p>
        </div>
        <div className="pointer-events-none absolute right-3 top-3 z-10 w-[150px] rounded-xl border border-white/15 bg-[#100c18]/90 p-2 text-[10px] shadow-lg backdrop-blur-sm sm:right-5 sm:top-5 sm:w-[190px] sm:p-3 sm:text-xs">
          <div className="flex items-center gap-1.5 text-amber-100">
            <Map size={14} />{" "}
            <strong>
              MISSION {event.step >= 6 ? "COMPLETE" : `${Math.min(event.step + 1, 6)} / 6`}
            </strong>
          </div>
          <p className="mt-1.5 leading-snug text-white">
            {event.step >= 6
              ? "Preliminary instructions received. You may explore the courtroom."
              : OBJECTIVES[event.step]}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-violet-400 transition-all"
              style={{ width: `${(event.step / 6) * 100}%` }}
            />
          </div>
        </div>
        <div
          ref={hostRef}
          className="relative mx-auto aspect-[5/3] w-full min-w-[760px] max-h-[min(70vh,720px)] overflow-hidden sm:min-w-0 [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:object-contain"
        />
        {!booted && (
          <div className="absolute inset-0 grid place-items-center bg-black/60 text-sm text-white">
            <span className="rounded-xl border border-white/15 bg-black/70 px-4 py-3">
              Loading the courtroom…
            </span>
          </div>
        )}
        {event.nearby && (
          <button
            onClick={interact}
            className="absolute bottom-28 left-1/2 z-20 -translate-x-1/2 rounded-full border border-violet-200/40 bg-[#1c1329]/95 px-4 py-2 text-sm font-semibold text-white shadow-xl"
          >
            E · Interact with {AREAS.find((a) => a.id === event.nearby)?.label}
          </button>
        )}
        <div className="absolute bottom-3 left-3 z-10 hidden rounded-xl border border-white/15 bg-[#100c18]/85 px-3 py-2 text-[11px] text-neutral-300 backdrop-blur sm:block">
          WASD / arrows move · E interact · I case file · Esc pause
        </div>
        <div className="absolute bottom-3 left-3 z-20 touch-none sm:hidden">
          <button
            type="button"
            aria-label="Virtual movement joystick"
            onPointerDown={joystickStart}
            onPointerMove={joystickMove}
            onPointerUp={joystickEnd}
            onPointerCancel={joystickEnd}
            className="relative grid h-[92px] w-[92px] touch-none place-items-center rounded-full border border-violet-200/35 bg-[#15101d]/80 text-violet-100 shadow-xl backdrop-blur"
            style={{ touchAction: "none" }}
          >
            <span className="absolute text-lg opacity-60">✥</span>
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-violet-300/25 text-[10px]">
              MOVE
            </span>
          </button>
        </div>
      </div>

      <div className="grid gap-3 border-t border-white/10 bg-[#100d17] p-3 sm:grid-cols-[1fr_auto] sm:items-center sm:px-5">
        <div
          className="flex min-h-[64px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2"
          aria-live="polite"
        >
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-400/15 text-violet-200">
            <MessageIcon />
          </div>
          <p className="text-sm leading-relaxed text-neutral-100">
            {dialogue ||
              (event.step >= 6
                ? "The judge has given the preliminary instructions. Explore the courtroom or return to the Case Simulator."
                : "Welcome to the TRANA Moot Court. Move to the marked areas and interact to complete your first mission.")}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            onClick={() => setPanel("case")}
            className="flex min-h-12 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs text-neutral-100 hover:bg-white/10"
          >
            <BookOpen size={17} /> Case File
          </button>
          <button
            onClick={interact}
            disabled={!event.nearby}
            className="flex min-h-12 items-center gap-2 rounded-xl bg-violet-400 px-4 text-xs font-bold text-[#130f1b] hover:bg-violet-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Gavel size={17} /> Interact
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-[11px] text-neutral-400 sm:px-5">
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-emerald-300" /> Training environment · no real
          proceeding or legal outcome
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPanel("reference")}
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <BookOpen size={13} /> Art reference
          </button>
          <button
            onClick={() => setPanel("settings")}
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <Settings size={13} /> Settings
          </button>
          <button
            onClick={() => setPanel("case")}
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <FileText size={13} /> Case file (I)
          </button>
        </div>
      </div>

      {panel !== "none" && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-3 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={
            panel === "case"
              ? "Fictional case file"
              : panel === "reference"
                ? "Courtroom visual reference"
                : "Courtroom settings"
          }
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-violet-300/30 bg-[#15111d] p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-violet-200">
                  {panel === "case"
                    ? "Court Registry · Case File"
                    : panel === "reference"
                      ? "Visual direction · reference only"
                      : "Courtroom Controls"}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-white">
                  {panel === "case"
                    ? filename
                    : panel === "reference"
                      ? "Courtroom art reference"
                      : "Pause & settings"}
                </h2>
              </div>
              <button
                onClick={() => (panel === "settings" ? resume() : setPanel("none"))}
                className="rounded-lg border border-white/15 p-2 text-neutral-200 hover:bg-white/10"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            {panel === "reference" ? (
              <div className="mt-4 space-y-3">
                <img
                  src="/images/moot-court-reference.jpg"
                  alt="Uploaded Indian pixel-art courtroom reference showing the judge's bench, counsel tables, witness box, registry and courtroom audience."
                  className="max-h-[60vh] w-full rounded-xl border border-white/15 object-contain"
                />
                <p className="text-xs leading-relaxed text-neutral-300">
                  This supplied image is available as a visual reference. The playable courtroom is
                  rendered from original scene geometry and is not the image used as its background.
                </p>
              </div>
            ) : panel === "case" ? (
              <>
                <p className="mt-2 text-xs text-amber-200">
                  FICTIONAL MOOT PROBLEM · not a real judgment
                </p>
                <div className="mt-4 grid gap-4 text-sm text-neutral-200">
                  <div>
                    <h3 className="font-semibold text-white">Facts of the dispute</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {facts.map((fact, i) => (
                        <li key={i}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Parties and procedural history</h3>
                    <p className="mt-1">
                      Petitioner: Aarav Mehta · Respondent: State of Dakshin Pradesh. This fictional
                      matter is listed for an initial hearing before the High Court. No real
                      judgment or citation is represented.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Issues for determination</h3>
                    <p className="mt-1">
                      What legal and factual basis supports the requested relief? What narrower
                      order, if any, could address the competing interests?
                    </p>
                  </div>
                  {caseTemplate?.key_statutory_points?.length ? (
                    <div>
                      <h3 className="font-semibold text-white">
                        Study points supplied for this exercise
                      </h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {caseTemplate.key_statutory_points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                      <p className="mt-2 text-xs text-neutral-400">
                        Verify current law and authorities independently; the simulator does not
                        validate these study prompts.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-semibold text-white">Relief sought</h3>
                      <p className="mt-1">
                        A time-bound, reasoned review and interim access arrangement, subject to
                        submissions from both sides.
                      </p>
                    </div>
                  )}
                  <p className="rounded-xl border border-sky-300/20 bg-sky-300/5 p-3 text-xs text-sky-100">
                    This fictional case file exists only for advocacy practice. It is not legal
                    advice, a real court filing, or a statement of current law.
                  </p>
                </div>
                <button
                  onClick={() => {
                    window.dispatchEvent(new Event("moot-case-reviewed"));
                  }}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-400 px-4 text-sm font-bold text-[#130f1b] hover:bg-violet-300"
                >
                  <Check size={16} /> Mark case file reviewed
                </button>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm text-neutral-300">
                  Move with WASD or arrow keys. Press E near an area to interact, I to open the case
                  file, and Esc to pause.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      gameRef.current?.events?.emit("game-restart");
                      setPanel("none");
                      setDialogue("Mission restarted. Enter the courtroom to begin.");
                    }}
                    className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-white"
                  >
                    <RotateCcw size={16} /> Restart mission
                  </button>
                  <button
                    onClick={resume}
                    className="flex items-center gap-2 rounded-lg bg-violet-400 px-3 py-2 text-sm font-semibold text-black"
                  >
                    <Play size={16} /> Resume
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function ScaleIcon() {
  return <Gavel size={19} />;
}
function MessageIcon() {
  return <BookOpen size={19} />;
}
