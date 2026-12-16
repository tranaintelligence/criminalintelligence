import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  BookOpen,
  Check,
  DoorOpen,
  Gavel,
  Map,
  MessageCircle,
  Play,
  RotateCcw,
  Settings,
  Shield,
  X,
} from "lucide-react";
import type { SimulationTemplate } from "@/lib/student-legal-library";

type AreaId = "petitioner" | "respondent" | "witness" | "registry" | "judge";
type Panel = "none" | "case" | "settings" | "map" | "argument" | "clarification";

const SAVE_KEY = "trana_moot_court_phase1_v2";
const OBJECTIVES = [
  "Select your counsel table",
  "Visit the Court Registry",
  "Review the fictional case file",
  "Address the Judge’s Bench",
  "Present your opening position",
  "Complete the courtroom orientation",
];

const COURT_AREAS: Array<{
  id: AreaId;
  label: string;
  description: string;
  style: CSSProperties;
}> = [
  {
    id: "judge",
    label: "Judge’s Bench",
    description:
      "The Court is in session. Select a courtroom action below or review the case file before addressing the Bench.",
    style: { left: "47.5%", top: "15%", width: "22%", height: "28%" },
  },
  {
    id: "petitioner",
    label: "Petitioner’s Counsel Table",
    description:
      "You are at the petitioner’s table. Choose your side and prepare submissions based on the fictional case record.",
    style: { left: "20%", top: "53%", width: "23%", height: "29%" },
  },
  {
    id: "respondent",
    label: "Respondent’s Table",
    description:
      "The respondent’s table is in view. Use the case file to consider the other side’s position; this orientation does not generate an AI argument.",
    style: { left: "61%", top: "53%", width: "20%", height: "29%" },
  },
  {
    id: "witness",
    label: "Witness Box",
    description:
      "Witness examination area selected. Keep any practice questions within the facts recorded in the fictional case file.",
    style: { left: "47%", top: "62%", width: "13%", height: "20%" },
  },
  {
    id: "registry",
    label: "Court Registry",
    description:
      "The Court Registry keeps the matter’s case file, facts, procedural history, issues, and requested relief.",
    style: { left: "83%", top: "35%", width: "16%", height: "31%" },
  },
];

export interface MootCourtGameProps {
  caseTemplate?: SimulationTemplate;
  onExit: () => void;
}

function readProgress() {
  if (typeof window === "undefined") return 0;
  try {
    const value = JSON.parse(localStorage.getItem(SAVE_KEY) || "null") as { step?: number } | null;
    return Math.max(0, Math.min(6, Number(value?.step) || 0));
  } catch {
    return 0;
  }
}

function writeProgress(step: number) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ step }));
  } catch {
    // The orientation remains usable when local storage is disabled.
  }
}

export function MootCourtGame({ caseTemplate, onExit }: MootCourtGameProps) {
  const [step, setStep] = useState(0);
  const [panel, setPanel] = useState<Panel>("none");
  const [activeArea, setActiveArea] = useState<AreaId | null>(null);
  const [dialogue, setDialogue] = useState(
    "Welcome to the TRANA Moot Court. Tap or click a courtroom area, or choose an action below.",
  );
  const [argument, setArgument] = useState("");
  const [clarification, setClarification] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => setStep(readProgress()), []);

  const filename = caseTemplate?.title || "Aarav Mehta v. State of Dakshin Pradesh";
  const facts = caseTemplate?.facts || [
    "Aarav Mehta challenges a district order that restricts access to a public records office.",
    "The order was issued after a short notice period and gives limited reasons.",
    "The petitioner seeks a narrowly tailored interim direction and a reasoned review.",
  ];
  const objective = step >= 6 ? "Orientation complete · Explore the courtroom" : OBJECTIVES[step];

  const advanceTo = (nextStep: number) => {
    setStep((current) => {
      const next = Math.max(current, Math.min(6, nextStep));
      writeProgress(next);
      return next;
    });
  };

  const selectArea = (id: AreaId) => {
    setActiveArea(id);
    const selected = COURT_AREAS.find((area) => area.id === id);
    if (selected) setDialogue(selected.description);
    if (id === "petitioner") advanceTo(1);
    if (id === "registry") advanceTo(2);
    if (id === "judge" && step >= 3) {
      setDialogue(
        "The Bench acknowledges counsel. Review the record and present a concise opening position when ready.",
      );
      advanceTo(4);
    }
  };

  const openCaseFile = () => {
    setPanel("case");
    if (step >= 2) advanceTo(3);
  };

  const submitOpening = () => {
    if (!argument.trim()) return;
    setSavedMessage(
      "Your practice note is saved for this session. It has not been sent to a judge or submitted as a court document.",
    );
    setDialogue(
      "Opening position noted for this practice session. The orientation is complete; use the existing Case Simulator hearing to make an AI-assisted submission.",
    );
    advanceTo(5);
    setPanel("none");
  };

  const submitClarification = () => {
    if (!clarification.trim()) return;
    setDialogue(
      "Your clarification request has been noted in this local practice session. No response was sent to a real or AI judge.",
    );
    setClarification("");
    setPanel("none");
  };

  const restart = () => {
    setStep(0);
    writeProgress(0);
    setActiveArea(null);
    setDialogue("Orientation restarted. Tap or click your counsel table to begin.");
    setSavedMessage("");
    setPanel("none");
  };

  const buttonZone = (title: string, style: React.CSSProperties, action: () => void) => (
    <button
      key={title}
      type="button"
      aria-label={title}
      title={title}
      onClick={action}
      className="group absolute z-20 cursor-pointer rounded-xl border border-transparent bg-transparent transition-colors hover:border-violet-200/80 hover:bg-violet-300/10 focus-visible:border-violet-100 focus-visible:bg-violet-300/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-200"
      style={style}
    >
      <span className="sr-only">{title}</span>
    </button>
  );

  return (
    <section
      className="overflow-hidden rounded-3xl border border-violet-400/35 bg-[#100d17]/95 shadow-[0_24px_80px_rgba(0,0,0,.55)]"
      aria-label="Interactive TRANA moot courtroom"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17121e] px-4 py-3 md:px-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-amber-300/50 bg-amber-400/10 text-amber-200">
            <Gavel size={19} />
          </div>
          <div>
            <div className="font-serif text-lg font-semibold text-white">TRANA MOOT COURT</div>
            <div className="text-xs text-neutral-400">
              Interactive courtroom orientation · Fictional exercise
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1.5 text-amber-100">
            Practice score: not scored
          </span>
          <span className="rounded-full border border-violet-300/25 bg-violet-300/10 px-3 py-1.5 text-violet-100">
            Novice Advocate · Orientation {step >= 6 ? "complete" : `${step + 1}/6`}
          </span>
          <button
            onClick={() => setPanel("settings")}
            className="rounded-lg border border-white/15 p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Courtroom settings"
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

      <div className="grid gap-3 border-b border-white/10 bg-[#17121e] px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.8fr)] md:px-5">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-200">
            Fictional case · Court registry
          </p>
          <p className="mt-1 truncate font-serif text-sm text-white sm:text-base">{filename}</p>
        </div>
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <Map size={13} className="text-amber-200" /> {objective}
            </span>
            <span>{Math.min(step, 6)}/6</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-violet-400 transition-all"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="bg-[#0b0910] p-2 sm:p-4">
        <div className="relative mx-auto aspect-video w-full max-w-[1280px] overflow-hidden rounded-xl border border-violet-200/20 bg-[#17111b] shadow-2xl">
          <img
            src="/images/moot-court-game-scene.jpg"
            alt="TRANA Moot Court pixel-art Indian courtroom, showing the judge’s bench, petitioner and respondent counsel tables, witness box, registry, courtroom audience, and interactive action bar."
            className="absolute inset-0 h-full w-full object-fill"
            draggable={false}
          />

          {COURT_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              aria-label={`Open ${area.label}`}
              title={area.label}
              onClick={() => selectArea(area.id)}
              className={`group absolute z-10 cursor-pointer rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${activeArea === area.id ? "border-amber-200/90 bg-amber-200/15 shadow-[inset_0_0_24px_rgba(255,208,112,.22)]" : "border-transparent bg-transparent hover:border-violet-100/70 hover:bg-violet-300/10"}`}
              style={area.style}
            >
              <span className="sr-only">{area.label}</span>
              <span className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-violet-200/40 bg-[#180f26]/95 px-2 py-1 text-[clamp(8px,1vw,12px)] font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {area.label}
              </span>
            </button>
          ))}

          {buttonZone(
            "Open courtroom map",
            { left: "1.2%", top: "86.5%", width: "4.5%", height: "12%" },
            () => setPanel("map"),
          )}
          {buttonZone(
            "Present an opening argument",
            { left: "73.5%", top: "83.5%", width: "6.2%", height: "15.5%" },
            () => setPanel("argument"),
          )}
          {buttonZone(
            "View case file",
            { left: "80%", top: "83.5%", width: "6.2%", height: "15.5%" },
            openCaseFile,
          )}
          {buttonZone(
            "Request clarification",
            { left: "86.3%", top: "83.5%", width: "6.2%", height: "15.5%" },
            () => setPanel("clarification"),
          )}
          {buttonZone(
            "End submissions",
            { left: "92.7%", top: "83.5%", width: "6.3%", height: "15.5%" },
            () => {
              setDialogue(
                "This orientation is complete. Return to the Case Simulator below to continue its existing AI-assisted hearing.",
              );
              advanceTo(6);
            },
          )}

          <div className="pointer-events-none absolute left-[15%] top-[83%] z-[11] flex h-[14%] w-[54%] items-center rounded-lg border border-violet-200/35 bg-[#160d22]/95 px-[2%] shadow-[0_3px_22px_rgba(0,0,0,.65)]">
            <p
              className="line-clamp-3 text-left text-[clamp(8px,1.15vw,15px)] font-medium leading-snug text-white sm:leading-relaxed"
              aria-live="polite"
            >
              {dialogue}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
          <p className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-300" /> Tap or click the highlighted
            courtroom areas and pictured controls.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Shield size={13} className="text-emerald-300" /> Practice only · no real proceeding or
            filing
          </p>
        </div>
      </div>

      <div className="grid gap-3 border-t border-white/10 bg-[#100d17] p-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-5">
        <div
          className="flex min-h-[64px] items-start gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2"
          aria-live="polite"
        >
          <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-400/15 text-violet-200">
            <MessageCircle size={17} />
          </div>
          <div className="min-w-0">
            <p className="text-sm leading-relaxed text-neutral-100">{dialogue}</p>
            {savedMessage && <p className="mt-1 text-xs text-emerald-200">{savedMessage}</p>}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <button
            onClick={() => setPanel("map")}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs text-neutral-100 hover:bg-white/10"
          >
            <Map size={16} /> Court map
          </button>
          <button
            onClick={openCaseFile}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs text-neutral-100 hover:bg-white/10"
          >
            <BookOpen size={16} /> Case file
          </button>
          <button
            onClick={() => setPanel("argument")}
            className="flex min-h-11 items-center gap-2 rounded-xl bg-violet-400 px-3 text-xs font-bold text-[#130f1b] hover:bg-violet-300"
          >
            <Gavel size={16} /> Present argument
          </button>
          <button
            onClick={() => setPanel("clarification")}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs text-neutral-100 hover:bg-white/10"
          >
            <MessageCircle size={16} /> Clarification
          </button>
          <button
            onClick={() => {
              setDialogue(
                "This orientation is complete. Return to the Case Simulator below to continue its existing AI-assisted hearing.",
              );
              advanceTo(6);
            }}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs text-neutral-100 hover:bg-white/10"
          >
            <Check size={16} /> End orientation
          </button>
        </div>
      </div>

      {panel !== "none" && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-3 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={
            panel === "case"
              ? "Fictional case file"
              : panel === "settings"
                ? "Courtroom settings"
                : panel === "map"
                  ? "Courtroom map"
                  : panel === "argument"
                    ? "Opening argument"
                    : "Request clarification"
          }
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-violet-300/30 bg-[#15111d] p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-violet-200">
                  {panel === "case"
                    ? "Court Registry · Fictional case file"
                    : panel === "settings"
                      ? "Courtroom controls"
                      : panel === "map"
                        ? "Interactive courtroom"
                        : panel === "argument"
                          ? "Practice submission"
                          : "Bench interaction"}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-white">
                  {panel === "case"
                    ? filename
                    : panel === "settings"
                      ? "Orientation settings"
                      : panel === "map"
                        ? "Select a courtroom area"
                        : panel === "argument"
                          ? "Present an opening position"
                          : "Request clarification"}
                </h2>
              </div>
              <button
                onClick={() => setPanel("none")}
                className="rounded-lg border border-white/15 p-2 text-neutral-200 hover:bg-white/10"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {panel === "case" ? (
              <>
                <p className="mt-2 text-xs text-amber-200">
                  FICTIONAL MOOT PROBLEM · not a real judgment
                </p>
                <div className="mt-4 grid gap-4 text-sm text-neutral-200">
                  <div>
                    <h3 className="font-semibold text-white">Facts of the dispute</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {facts.map((fact, index) => (
                        <li key={index}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Parties and procedural history</h3>
                    <p className="mt-1">
                      Petitioner: Aarav Mehta · Respondent: State of Dakshin Pradesh. This fictional
                      matter is listed for an initial High Court hearing. No real judgment or
                      citation is represented.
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
                        {caseTemplate.key_statutory_points.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))}
                      </ul>
                      <p className="mt-2 text-xs text-neutral-400">
                        Verify current law and authorities independently; these prompts are not
                        validated legal sources.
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
                    This fictional case file is for advocacy practice. It is not legal advice, a
                    real court filing, or a statement of current law.
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (step >= 2) advanceTo(3);
                    setDialogue(
                      "Case file reviewed. The material facts are on the record. Select the Judge’s Bench to continue the orientation.",
                    );
                    setPanel("none");
                  }}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-400 px-4 text-sm font-bold text-[#130f1b] hover:bg-violet-300"
                >
                  <Check size={16} /> Mark case file reviewed
                </button>
              </>
            ) : panel === "map" ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {COURT_AREAS.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => {
                      selectArea(area.id);
                      setPanel("none");
                    }}
                    className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left text-sm text-white hover:border-violet-300/40 hover:bg-violet-300/10"
                  >
                    <Gavel size={17} className="text-violet-200" />
                    {area.label}
                  </button>
                ))}
              </div>
            ) : panel === "argument" ? (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  submitOpening();
                }}
              >
                <p className="text-sm text-neutral-300">
                  Write a short opening position for this fictional exercise. It remains in this
                  browser session and is not submitted to a court or the AI hearing.
                </p>
                <label
                  className="block text-xs font-medium text-neutral-200"
                  htmlFor="moot-opening"
                >
                  Your opening position
                </label>
                <textarea
                  id="moot-opening"
                  value={argument}
                  onChange={(event) => setArgument(event.target.value)}
                  rows={6}
                  maxLength={4000}
                  required
                  className="w-full rounded-xl border border-white/15 bg-black/30 p-3 text-sm leading-relaxed text-white outline-none focus:border-violet-300"
                  placeholder="State the relief sought, identify the central issue, and briefly connect it to the facts…"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-neutral-500">
                    {argument.length}/4000 characters · saved only for this session
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-400 px-4 text-sm font-bold text-[#130f1b] hover:bg-violet-300"
                  >
                    <Gavel size={16} /> Save practice note
                  </button>
                </div>
              </form>
            ) : panel === "clarification" ? (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  submitClarification();
                }}
              >
                <p className="text-sm text-neutral-300">
                  Write what you would ask the Bench to clarify. This is a local practice prompt; no
                  judge response is generated here.
                </p>
                <label
                  className="block text-xs font-medium text-neutral-200"
                  htmlFor="moot-clarification"
                >
                  Clarification request
                </label>
                <textarea
                  id="moot-clarification"
                  value={clarification}
                  onChange={(event) => setClarification(event.target.value)}
                  rows={4}
                  maxLength={1500}
                  required
                  className="w-full rounded-xl border border-white/15 bg-black/30 p-3 text-sm leading-relaxed text-white outline-none focus:border-violet-300"
                  placeholder="What point in the record or procedure would you ask the Court to clarify?"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-400 px-4 text-sm font-bold text-[#130f1b] hover:bg-violet-300"
                >
                  <MessageCircle size={16} /> Save request
                </button>
              </form>
            ) : panel === "settings" ? (
              <div className="mt-4 space-y-4 text-sm text-neutral-300">
                <p>
                  Interact directly with the scene using a mouse, trackpad, or touch screen. Select
                  a labeled location or use Court map. No keyboard movement or virtual joystick is
                  used.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={restart}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 text-white hover:bg-white/10"
                  >
                    <RotateCcw size={16} /> Restart orientation
                  </button>
                  <button
                    onClick={() => setPanel("none")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-400 px-3 font-semibold text-black hover:bg-violet-300"
                  >
                    <Play size={16} /> Resume
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
