import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  Gavel,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Scale,
  Sparkles,
  ArrowLeft,
  Send,
  Award,
  BookOpen,
  HelpCircle,
  FileText,
  User,
  Shield,
  Layers,
  Volume2,
  Mic,
  Briefcase,
  Flame,
  MessageSquare,
  Landmark,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { StudentWorkspaceBackdrop } from "@/components/StudentWorkspaceBackdrop";
import { API_URL } from "@/lib/trana-backend";
import { authFetch, useAuth } from "@/lib/trana-auth";
import {
  SimulationTemplate,
  fetchSimulationTemplates,
} from "@/lib/student-legal-library";
import { STUDENT_SIMULATION_CASES } from "@/lib/student-simulation-cases";
import {
  CourtroomPixelScene,
  PixelJudgeAvatar,
  PixelOppositionAvatar,
  PixelDefenseAvatar,
} from "@/components/CourtroomPixelScene";

export const Route = createFileRoute("/_authenticated/student/simulator")({
  head: () => ({
    meta: [
      { title: "Courtroom Case Simulator — TRANA Student" },
      {
        name: "description",
        content:
          "High-fidelity courtroom litigation simulator with presiding judicial bench, defense and prosecution tables, witness stand, and real-time judicial feedback.",
      },
    ],
  }),
  component: StudentSimulatorPage,
});

interface ChatTurn {
  sender: "judge" | "advocate" | "prosecutor" | "witness";
  name: string;
  roleTitle: string;
  text: string;
  timestamp: string;
  type?: "submission" | "question" | "ruling" | "objection";
}

interface AdjournedSession {
  template: SimulationTemplate;
  turns: ChatTurn[];
  inputArgument: string;
  timestamp: string;
  courtroomPhase?: CourtroomPhase;
  irrelevantSubmissions?: number;
}

type CourtroomPhase = "ready" | "waiting_opposition" | "opposition_review" | "waiting_judge" | "opposition_error" | "judge_error";

const ADJOURNED_STORAGE_KEY = "trana_case_simulator_adjourned_session";

function normalizeSimulationTemplate(template: SimulationTemplate): SimulationTemplate {
  const strings = (value: unknown): string[] => Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
  return {
    ...template,
    id: typeof template.id === "string" ? template.id : "case-unknown",
    title: typeof template.title === "string" ? template.title : "Untitled case exercise",
    legal_field: typeof template.legal_field === "string" ? template.legal_field : "Criminal Law",
    court: typeof template.court === "string" ? template.court : "Moot Court",
    scenario_text: typeof template.scenario_text === "string" ? template.scenario_text : "Review the case facts and submissions before the Court.",
    facts: strings(template.facts),
    key_statutory_points: strings(template.key_statutory_points),
    opening_prompt: typeof template.opening_prompt === "string" ? template.opening_prompt : "Present your position by addressing the facts and legal issues in this case.",
    judge_follow_up: typeof template.judge_follow_up === "string" ? template.judge_follow_up : "Which fact in the record most strongly supports the relief you seek?",
    opposing_position: typeof template.opposing_position === "string" ? template.opposing_position : "The opposing side disputes the relief sought on this record.",
  };
}

function normalizeAdjournedSession(value: unknown): AdjournedSession | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Partial<AdjournedSession>;
  if (!candidate.template || typeof candidate.template !== "object") return null;
  const turns = Array.isArray(candidate.turns)
    ? candidate.turns.filter((turn): turn is ChatTurn => Boolean(
        turn && typeof turn === "object" &&
        ["judge", "advocate", "prosecutor", "witness"].includes((turn as ChatTurn).sender) &&
        typeof (turn as ChatTurn).text === "string"
      )).map((turn) => ({
        sender: turn.sender,
        name: typeof turn.name === "string" ? turn.name : "Court participant",
        roleTitle: typeof turn.roleTitle === "string" ? turn.roleTitle : "Courtroom",
        text: turn.text,
        timestamp: typeof turn.timestamp === "string" ? turn.timestamp : "",
        type: turn.type,
      }))
    : [];
  const validPhases: CourtroomPhase[] = ["ready", "waiting_opposition", "opposition_review", "waiting_judge", "opposition_error", "judge_error"];
  return {
    template: normalizeSimulationTemplate(candidate.template as SimulationTemplate),
    turns,
    inputArgument: typeof candidate.inputArgument === "string" ? candidate.inputArgument : "",
    timestamp: typeof candidate.timestamp === "string" ? candidate.timestamp : "",
    courtroomPhase: validPhases.includes(candidate.courtroomPhase as CourtroomPhase) ? candidate.courtroomPhase : "ready",
    irrelevantSubmissions: Number.isFinite(candidate.irrelevantSubmissions) ? Number(candidate.irrelevantSubmissions) : 0,
  };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? value as Record<string, unknown> : {};
}

function cleanCourtroomDialogue(value: string): string {
  return value
    .replace(/\[\[IRRELEVANT\]\]/gi, "")
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/gi, "$1")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[*_~`]/g, "")
    .replace(/^\s*[-•]\s+/gm, "")
    .replace(/\s*\n+\s*/g, " ")
    .replace(/^\s*(?:state counsel|opposing counsel|public prosecutor|presiding judge|judge)\s*:\s*/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function keepCourtroomReplyConcise(value: string, wordLimit: number): string {
  const sentences = value.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [value];
  const spoken: string[] = [];
  let wordCount = 0;
  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    if (wordCount + words.length > wordLimit) {
      const remaining = wordLimit - wordCount;
      if (remaining > 0 && spoken.length === 0) spoken.push(words.slice(0, remaining).join(" "));
      break;
    }
    spoken.push(sentence.trim());
    wordCount += words.length;
    if (spoken.length >= 4) break;
  }
  const result = spoken.join(" ").trim();
  if (!result) return value.split(/\s+/).slice(0, wordLimit).join(" ");
  return result;
}

function buildCaseQuickSubmissions(template: SimulationTemplate) {
  const safeTemplate = normalizeSimulationTemplate(template);
  const legalPoint = safeTemplate.key_statutory_points[0] || safeTemplate.legal_field || "the governing legal framework";
  const nextLegalPoint = safeTemplate.key_statutory_points[1] || legalPoint;
  const firstFact = safeTemplate.facts[0] || safeTemplate.scenario_text;
  const secondFact = safeTemplate.facts[1] || firstFact;
  const thirdFact = safeTemplate.facts[2] || secondFact;
  const opponentPosition = safeTemplate.opposing_position || "the other side disputes the relief sought";
  return [
    {
      label: "Lead with the governing issue",
      text: `May it please the Court. This matter concerns ${safeTemplate.title}. The governing issue is ${legalPoint}. The record states that ${firstFact} I ask the Court to assess that fact under the applicable legal test.`,
    },
    {
      label: "Answer the opposing position",
      text: `My learned friend's position is that ${opponentPosition} The record also shows that ${secondFact} In light of ${nextLegalPoint}, that point should be weighed against the actual evidence before the Court.`,
    },
    {
      label: "Connect the facts to the law",
      text: `The material fact is that ${thirdFact} Read with ${legalPoint}, it bears directly on the issue in ${safeTemplate.title}. I ask the Court to focus on the record and the relief properly available on these facts.`,
    },
  ];
}

function dialogueSimilarity(left: string, right: string): number {
  const stopWords = new Set(["what", "that", "this", "with", "from", "were", "your", "their", "court", "counsel", "under", "case", "record", "should", "does", "have", "would", "could", "about", "which"]);
  const words = (text: string) => new Set(text.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 3 && !stopWords.has(word)) || []);
  const a = words(left);
  const b = words(right);
  if (!a.size || !b.size) return 0;
  let overlap = 0;
  for (const word of a) if (b.has(word)) overlap += 1;
  return overlap / Math.min(a.size, b.size);
}

const OPPOSITION_TACTICS = [
  "challenge how the governing legal threshold is met on this record",
  "test the advocate's inference against one specific recorded fact",
  "identify an evidentiary gap that matters to the requested relief",
  "address the scope or safeguards of the relief sought",
  "distinguish the advocate's legal point from the decisive fact in this case",
];

function buildOppositionFallback(template: SimulationTemplate, round: number, avoid: string[] = [], latestSubmission = "") {
  const points = template.key_statutory_points;
  const facts = template.facts;
  const point = points[round % Math.max(1, points.length)] || template.legal_field || "the governing legal test";
  const fact = facts[round % Math.max(1, facts.length)] || template.scenario_text;
  const alternatives = [
    `The State's separate submission concerns ${point}; the record also shows ${fact}`,
    `The remaining issue for the State is ${point}, which must be considered alongside ${fact}`,
    `The State's distinct point is ${point}. The recorded fact that ${fact} remains material to it`,
    `Turning to a separate issue, ${point}. On that issue, the record states ${fact}`,
    `The State now addresses a different point: ${point}. The relevant record fact is ${fact}`,
  ];
  for (let offset = 0; offset < alternatives.length; offset += 1) {
    const candidate = alternatives[(round + offset) % alternatives.length];
    const answer = latestSubmission ? keepCourtroomReplyConcise(cleanCourtroomDialogue(latestSubmission), 12) : "your last submission";
    const tailored = `I have heard counsel's answer that ${answer}. ${candidate}`;
    if (!avoid.some((previous) => dialogueSimilarity(tailored, previous) >= 0.55)) return tailored;
  }
  return `${alternatives[(round + 1) % alternatives.length]} Counsel's latest answer does not resolve that distinct issue.`;
}

function buildBenchFallback(template: SimulationTemplate, round: number, avoid: string[] = []): string {
  const points = template.key_statutory_points;
  const facts = template.facts;
  const point = points[round % Math.max(1, points.length)] || template.legal_field || "the issue before the Court";
  const fact = facts[(round + 1) % Math.max(1, facts.length)] || template.scenario_text;
  const alternatives = [
    `Counsel, where in the record is the strongest support for your position on ${point}?`,
    `How do you reconcile the recorded fact that ${fact} with your submission on ${point}?`,
    `What narrower relief would address ${fact} without deciding more than the issue in ${point}?`,
    `Which material fact in the record does the opposing argument leave unanswered, and how does it affect ${point}?`,
    `What evidence permits the Court to draw the inference you urge from ${fact}?`,
  ];
  for (let offset = 0; offset < alternatives.length; offset += 1) {
    const candidate = alternatives[(round + offset) % alternatives.length];
    if (!avoid.some((previous) => dialogueSimilarity(candidate, previous) >= 0.55)) return candidate;
  }
  return alternatives[(round + 1) % alternatives.length];
}

function StudentSimulatorPage() {
  const { credential } = useAuth();
  const [templates, setTemplates] = useState<SimulationTemplate[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedField, setSelectedField] = useState<string>("all");
  const [activeTemplate, setActiveTemplate] = useState<SimulationTemplate | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [inputArgument, setInputArgument] = useState("");
  const [isSubmittingTurn, setIsSubmittingTurn] = useState(false);
  const [courtroomPhase, setCourtroomPhase] = useState<CourtroomPhase>("ready");
  const [irrelevantSubmissions, setIrrelevantSubmissions] = useState(0);
  const [isGavelStriking, setIsGavelStriking] = useState(false);
  const [adjournedSession, setAdjournedSession] = useState<AdjournedSession | null>(null);
  const [evaluationResult, setEvaluationResult] = useState<{
    score: number;
    breakdown: Record<string, number>;
    feedback: string;
  } | null>(null);

  const transcriptContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadTemplates() {
      const data = await fetchSimulationTemplates();
      const merged = new Map<string, SimulationTemplate>();
      STUDENT_SIMULATION_CASES.forEach((template) => {
        const safeTemplate = normalizeSimulationTemplate(template);
        merged.set(safeTemplate.id, safeTemplate);
      });
      data.forEach((template) => {
        const safeTemplate = normalizeSimulationTemplate({
          ...template,
          legal_field: template.legal_field || "Criminal Law",
        });
        merged.set(safeTemplate.id, safeTemplate);
      });
      setTemplates([...merged.values()]);
    }
    loadTemplates();

    try {
      const raw = localStorage.getItem(ADJOURNED_STORAGE_KEY);
      if (raw) setAdjournedSession(normalizeAdjournedSession(JSON.parse(raw)));
    } catch {}
  }, []);

  // Scroll ONLY the internal transcript container, NEVER the window!
  useEffect(() => {
    if (transcriptContainerRef.current) {
      transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight;
    }
  }, [turns]);

  function triggerGavel() {
    setIsGavelStriking(true);
    setTimeout(() => setIsGavelStriking(false), 900);
  }

  function handleStartSimulation(template: SimulationTemplate) {
    const safeTemplate = normalizeSimulationTemplate(template);
    setActiveTemplate(safeTemplate);
    setEvaluationResult(null);
    setCourtroomPhase("ready");
    setIrrelevantSubmissions(0);
    triggerGavel();
    setTurns([
      {
        sender: "judge",
        name: "Presiding Judge",
        roleTitle: "Bench (Presiding Officer)",
        text: `The Court is in session. Matter called: "${safeTemplate.title}". ${safeTemplate.opening_prompt}`,
        timestamp: "10:30 AM",
        type: "question",
      },
    ]);
  }

  // 1. Step Down: completely resets the case and closes normally
  function handleStepDown() {
    setActiveTemplate(null);
    setTurns([]);
    setInputArgument("");
    setEvaluationResult(null);
    setIsSubmittingTurn(false);
    setCourtroomPhase("ready");
    toast.info("Stepped down from the podium. Case closed and reset.");
  }

  // 2. Adjourn Session: saves progress so user can resume at their convenience
  function handleAdjournSession() {
    if (!activeTemplate) return;
    const sessionData: AdjournedSession = {
      template: activeTemplate,
      turns,
      inputArgument,
      timestamp: new Date().toISOString(),
      courtroomPhase,
      irrelevantSubmissions,
    };
    try {
      localStorage.setItem(ADJOURNED_STORAGE_KEY, JSON.stringify(sessionData));
      setAdjournedSession(sessionData);
    } catch (err) {
      console.warn("Failed to persist adjourned session:", err);
    }

    setActiveTemplate(null);
    setTurns([]);
    setInputArgument("");
    setEvaluationResult(null);
    setIsSubmittingTurn(false);
    setCourtroomPhase("ready");
    toast.success(
      "Court adjourned! Proceedings saved. You can take your time and resume from where you left off at your convenience."
    );
  }

  function handleResumeAdjournedTrial() {
    if (!adjournedSession) return;
    const safeTemplate = normalizeSimulationTemplate(adjournedSession.template);
    setActiveTemplate(safeTemplate);
    setTurns(adjournedSession.turns);
    setInputArgument(adjournedSession.inputArgument || "");
    setEvaluationResult(null);
    setCourtroomPhase(adjournedSession.courtroomPhase || "ready");
    setIrrelevantSubmissions(adjournedSession.irrelevantSubmissions || 0);
    setIsSubmittingTurn(false);
    triggerGavel();
    toast.success(`Resumed trial for "${safeTemplate.title}" from where you left off.`);
  }

  function handleDiscardAdjournedSession() {
    try {
      localStorage.removeItem(ADJOURNED_STORAGE_KEY);
      setAdjournedSession(null);
      toast.info("Adjourned trial record removed.");
    } catch {}
  }

  async function requestCourtroomReply(speaker: "opposition" | "judge", contextTurns: ChatTurn[]) {
    if (!activeTemplate) throw new Error("No active case is selected.");
    const priorOppositionTurns = contextTurns.filter((turn) => turn.sender === "prosecutor");
    const priorBenchTurns = contextTurns.filter((turn) => turn.sender === "judge");
    const oppositionRound = priorOppositionTurns.length;
    const benchRound = Math.max(0, priorBenchTurns.length - 1);
    const oppositionTactic = OPPOSITION_TACTICS[oppositionRound % OPPOSITION_TACTICS.length];
    const freshBenchPoint = activeTemplate.key_statutory_points[benchRound % Math.max(1, activeTemplate.key_statutory_points.length)] || activeTemplate.title;
    const speakerName = speaker === "opposition"
      ? (activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "State Counsel" : "Opposing Counsel")
      : "Presiding Judge";
    const roleInstruction = speaker === "opposition"
      ? `Speak as ${speakerName} in a realistic, sharp but professionally civil courtroom exchange. This is opposition turn ${oppositionRound + 1}. Take this fresh line of argument: ${oppositionTactic}. The advocate has just replied to the Bench or your prior position: address what they actually said. If they answered a point, acknowledge that and move on; do not ask them the same thing again. Add a new counterpoint not raised in your earlier submissions, and do not ask any questions. Maximum 2–3 spoken sentences and 70 words. Do not repeat or paraphrase your earlier points, give legal advice, explain general rights, list options, use question-and-answer format, or speak for the advocate. Never invent facts or legal citations. First assess whether the latest advocate submission is materially relevant. If unrelated or materially off-topic, begin with exactly [[IRRELEVANT]], do not debate that point, and briefly direct counsel to the issues before the Court. Otherwise omit the marker.`
      : `Speak as the Presiding Judge. This is follow-up ${benchRound + 1}. Ask one short, pointed, fair courtroom question testing this fresh issue: ${freshBenchPoint}. Maximum 2 spoken sentences and 45 words. Ask about an unresolved issue not already asked by the Bench or argued by opposing counsel. Do not repeat or paraphrase either speaker, do not answer your own question, give legal advice, list rules, decide the case, or invent facts/citations. If opposing counsel's latest argument is materially irrelevant, begin with exactly [[IRRELEVANT]]; the Court will bang the gavel and redirect counsel.`;
    const response = await authFetch(`${API_URL}/api/analyze`, credential, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model_preference: "quick",
        query: `${roleInstruction}\n\nReturn only natural spoken dialogue, with no Markdown, headings, bullets, links, URLs, analysis, coaching, or citations rendered as links. Plain spoken legal references are fine.`,
        ephemeral_context: `COURT: ${activeTemplate.court}\nCASE: ${activeTemplate.title}\nFIELD: ${activeTemplate.legal_field || "Criminal Law"}\nSCENARIO: ${activeTemplate.scenario_text}\nMATERIAL FACTS:\n${activeTemplate.facts.map((fact) => `- ${fact}`).join("\n")}\nLEGAL ISSUES PROVIDED FOR THIS EXERCISE:\n${activeTemplate.key_statutory_points.map((point) => `- ${point}`).join("\n")}\nLATEST ADVOCATE SUBMISSION (respond to this exact answer): ${[...contextTurns].reverse().find((turn) => turn.sender === "advocate")?.text || "None yet"}\nCASE-SPECIFIC BENCH QUESTION TO TEST: ${activeTemplate.judge_follow_up || activeTemplate.opening_prompt}\nPRIOR OPPOSITION ARGUMENTS (do not reuse):\n${priorOppositionTurns.slice(-5).map((turn, index) => `${index + 1}. ${turn.text}`).join("\n") || "None yet"}\nPRIOR BENCH QUESTIONS (do not reuse):\n${priorBenchTurns.slice(1).slice(-5).map((turn, index) => `${index + 1}. ${turn.text}`).join("\n") || "None yet"}\nRECENT COURTROOM TRANSCRIPT:\n${contextTurns.slice(-16).map((turn) => `${turn.roleTitle}: ${turn.text}`).join("\n")}\n\nTreat these supplied facts and issues as the entire case record. This is a legal education simulation, not a real court proceeding.`,
      }),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(typeof payload.detail === "string" ? payload.detail : "The courtroom could not respond. Please try again.");
    }
    const payload = asRecord(await response.json().catch(() => ({})));
    const analysis = asRecord(payload.analysis);
    const rawDialogue = [analysis.conversational_reply, analysis.general_analysis, analysis.situation_meaning]
      .find((value): value is string => typeof value === "string" && value.trim().length > 0)?.trim() || "";
    if (!rawDialogue) throw new Error("The courtroom response was empty. Please try again.");
    const irrelevant = /\[\[IRRELEVANT\]\]/i.test(rawDialogue);
    const dialogue = keepCourtroomReplyConcise(cleanCourtroomDialogue(rawDialogue), speaker === "opposition" ? 70 : 45);
    if (!dialogue) throw new Error("The courtroom response was empty. Please try again.");
    return { dialogue, irrelevant };
  }

  async function handleSendArgument(customText?: string) {
    const userText = (customText || inputArgument).trim();
    if (!userText || isSubmittingTurn || !activeTemplate || courtroomPhase !== "ready") return;

    // Record window scroll position to lock it in place — never let page go down!
    const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;

    setInputArgument("");
    const newTurns: ChatTurn[] = [
      ...turns,
      {
        sender: "advocate",
        name: "Advocate (You)",
        roleTitle: activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "Defense Counsel" : "Counsel for the Applicant",
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "submission",
      },
    ];
    setTurns(newTurns);
    setIsSubmittingTurn(true);
    setCourtroomPhase("waiting_opposition");

    if (typeof window !== "undefined") {
      try { requestAnimationFrame(() => window.scrollTo(0, currentScrollY)); } catch { /* Keep the hearing usable if animation scheduling is unavailable. */ }
    }

    try {
      const response = await requestCourtroomReply("opposition", newTurns);
      triggerGavel();
      if (response.irrelevant) {
        setIrrelevantSubmissions((count) => count + 1);
        setTurns((previous) => [...previous, {
          sender: "judge",
          name: "Presiding Judge",
          roleTitle: "Bench · Relevance Warning",
          text: `The Court will not entertain that submission. Counsel, confine your next argument to the issues in this case: ${activeTemplate.key_statutory_points.join("; ")}.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          type: "objection",
        }]);
        setCourtroomPhase("ready");
        return;
      }
      const previousOpposition = turns.filter((turn) => turn.sender === "prosecutor").map((turn) => turn.text);
      const repeatsOwnArgument = previousOpposition.some((argument) => dialogueSimilarity(response.dialogue, argument) >= 0.62);
      const oppositionDialogue = response.dialogue.includes("?") || repeatsOwnArgument
        ? buildOppositionFallback(activeTemplate, previousOpposition.length, previousOpposition, userText)
        : response.dialogue;
      const oppositionTurn: ChatTurn = {
        sender: "prosecutor",
        name: activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "Adv. Alok Verma" : "Opposing Counsel",
        roleTitle: activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "Public Prosecutor (State)" : "Opposing Counsel",
        text: oppositionDialogue,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "objection",
      };
      setTurns((previous) => [...previous, oppositionTurn]);
      setCourtroomPhase("opposition_review");
    } catch (error) {
      setCourtroomPhase("opposition_error");
      toast.error(error instanceof Error ? error.message : "Could not get opposing counsel's response.");
    } finally {
      setIsSubmittingTurn(false);
      if (typeof window !== "undefined") {
        try { requestAnimationFrame(() => window.scrollTo(0, currentScrollY)); } catch { /* Ignore scroll restoration failures. */ }
      }
    }
  }

  async function handleCallTheBench() {
    if ((courtroomPhase !== "opposition_review" && courtroomPhase !== "judge_error") || isSubmittingTurn) return;
    setIsSubmittingTurn(true);
    setCourtroomPhase("waiting_judge");
    try {
      const priorBenchTurns = turns.filter((turn) => turn.sender === "judge").length;
      const firstCaseQuestion = priorBenchTurns <= 1 ? activeTemplate?.judge_follow_up : undefined;
      const response = firstCaseQuestion
        ? { dialogue: keepCourtroomReplyConcise(cleanCourtroomDialogue(firstCaseQuestion), 45), irrelevant: false }
        : await requestCourtroomReply("judge", turns);
      triggerGavel();
      const latestOpposition = [...turns].reverse().find((turn) => turn.sender === "prosecutor");
      const previousJudgeQuestions = turns.filter((turn) => turn.sender === "judge").map((turn) => turn.text);
      let judgeDialogue = response.dialogue;
      const repeatsOpposition = latestOpposition && dialogueSimilarity(judgeDialogue, latestOpposition.text) >= 0.45;
      const repeatsEarlierQuestion = previousJudgeQuestions.some((question) => dialogueSimilarity(judgeDialogue, question) >= 0.65);
      const allPriorDialogue = [
        ...previousJudgeQuestions,
        ...turns.filter((turn) => turn.sender === "prosecutor").map((turn) => turn.text),
      ];
      if (repeatsOpposition || repeatsEarlierQuestion) {
        judgeDialogue = buildBenchFallback(activeTemplate, Math.max(0, priorBenchTurns - 1), allPriorDialogue);
      }
      setTurns((previous) => [...previous, {
        sender: "judge",
        name: "Presiding Judge",
        roleTitle: "Bench (Presiding Officer)",
        text: response.irrelevant
          ? `Order. The Court will not entertain that irrelevant point. Counsel, address the issues before this Court: ${activeTemplate?.key_statutory_points.join("; ")}.`
          : judgeDialogue,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "question",
      }]);
      setCourtroomPhase("ready");
    } catch (error) {
      setCourtroomPhase("judge_error");
      toast.error(error instanceof Error ? error.message : "Could not get the Bench's response.");
    } finally {
      setIsSubmittingTurn(false);
    }
  }

  async function handleRetryOpposition() {
    if (courtroomPhase !== "opposition_error" || isSubmittingTurn) return;
    setIsSubmittingTurn(true);
    setCourtroomPhase("waiting_opposition");
    try {
      const response = await requestCourtroomReply("opposition", turns);
      if (response.irrelevant) {
        setIrrelevantSubmissions((count) => count + 1);
        setTurns((previous) => [...previous, {
          sender: "judge",
          name: "Presiding Judge",
          roleTitle: "Bench · Relevance Warning",
          text: `The Court will not entertain that submission. Counsel, confine your next argument to the issues in this case: ${activeTemplate?.key_statutory_points.join("; ")}.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          type: "objection",
        }]);
        setCourtroomPhase("ready");
        triggerGavel();
        return;
      }
      const previousOpposition = turns.filter((turn) => turn.sender === "prosecutor").map((turn) => turn.text);
      const repeatsOwnArgument = previousOpposition.some((argument) => dialogueSimilarity(response.dialogue, argument) >= 0.62);
      const oppositionDialogue = response.dialogue.includes("?") || repeatsOwnArgument
        ? buildOppositionFallback(activeTemplate!, previousOpposition.length, previousOpposition, [...turns].reverse().find((turn) => turn.sender === "advocate")?.text || "")
        : response.dialogue;
      setTurns((previous) => [...previous, {
        sender: "prosecutor",
        name: activeTemplate?.legal_field === "Criminal Law" || !activeTemplate?.legal_field ? "Adv. Alok Verma" : "Opposing Counsel",
        roleTitle: activeTemplate?.legal_field === "Criminal Law" || !activeTemplate?.legal_field ? "Public Prosecutor (State)" : "Opposing Counsel",
        text: oppositionDialogue,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "objection",
      }]);
      setCourtroomPhase("opposition_review");
    } catch (error) {
      setCourtroomPhase("opposition_error");
      toast.error(error instanceof Error ? error.message : "Could not get opposing counsel's response.");
    } finally {
      setIsSubmittingTurn(false);
    }
  }

  function handleConcludeSimulation() {
    if (!activeTemplate) return;
    const relevanceDeduction = Math.min(20, irrelevantSubmissions * 5);
    const score = 100 - relevanceDeduction;
    setEvaluationResult({
      score,
      breakdown: {
        "Issue identification": 25,
        "Law and authority": 25,
        "Application to the case record": 30,
        "Courtroom relevance & conduct": 20 - relevanceDeduction,
      },
      feedback: irrelevantSubmissions > 0
        ? `The Court recorded ${irrelevantSubmissions} materially off-topic submission${irrelevantSubmissions === 1 ? "" : "s"}, with a ${relevanceDeduction}-point deduction. Keep submissions tied to the issues and facts in the case record. Your relevant arguments were considered in this ${activeTemplate.legal_field || "Criminal Law"} exercise.`
        : `Your submissions remained relevant to this ${activeTemplate.legal_field || "Criminal Law"} case. Keep each point anchored to the record and the issues before the Court.`,
    });
    triggerGavel();
    toast.success("Courtroom hearing concluded! Bench evaluation generated.");
  }

  function renderTranscriptTurn(turn: ChatTurn, index: number) {
    const isAdvocate = turn.sender === "advocate";
    const isJudge = turn.sender === "judge";
    const isProsecutor = turn.sender === "prosecutor";
    return (
      <div key={index} className={`min-w-0 flex flex-col ${isJudge ? "items-center" : isAdvocate ? "items-start" : "items-end"}`}>
        <div className="flex flex-wrap items-center gap-2 mb-1 px-1">
          {isJudge && <PixelJudgeAvatar isGavelStriking={isGavelStriking} />}
          {isProsecutor && <PixelOppositionAvatar isObjecting={true} />}
          {isAdvocate && <PixelDefenseAvatar />}
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${isJudge ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : isProsecutor ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" : "bg-purple-500/20 text-purple-300 border border-purple-500/40"}`}>
            {turn.roleTitle}
          </span>
          <span className="text-[10px] font-mono text-neutral-400">{turn.name}</span>
          <span className="text-[9px] font-mono text-neutral-500 ml-auto">{turn.timestamp}</span>
        </div>
        <div className={`w-full p-4 rounded-2xl text-xs md:text-sm leading-relaxed break-words whitespace-pre-wrap shadow-lg ${isAdvocate ? "bg-gradient-to-r from-purple-950/70 to-purple-900/60 border border-purple-500/50 text-white rounded-tl-none font-sans" : isProsecutor ? "bg-gradient-to-r from-rose-950/60 to-red-900/50 border border-rose-500/40 text-rose-100 rounded-tr-none font-sans" : "bg-gradient-to-r from-[#2c170d] to-[#1c0f08] border border-amber-500/50 text-amber-50 rounded-t-2xl font-serif shadow-amber-950/40"}`}>
          {turn.text}
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate min-h-screen space-y-6 max-w-7xl mx-auto pb-16">
      <StudentWorkspaceBackdrop scene="courtroom" />

      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/30 pb-5 backdrop-blur-md bg-black/60 p-4 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-md">
              <Gavel className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-wide font-serif">
              Courtroom Case Simulator
            </h1>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase font-bold">
              Live Judicial Bench
            </span>
          </div>
          <p className="text-xs text-neutral-300 mt-1 max-w-2xl">
            Practice hearings across all 16 Legal Library fields, from criminal trials and constitutional review to property, tax, health and international law.
          </p>
        </div>

        <Link
          to="/student/library"
          className="apple-glass-pill px-4 py-2 text-xs text-amber-300 hover:text-white flex items-center gap-2 self-start sm:self-auto border-amber-500/30 bg-black/60 shadow-lg"
        >
          <BookOpen className="h-4 w-4 text-amber-400" />
          <span>Statutory Library</span>
        </Link>
      </div>

      {activeTemplate ? (
        /* ══════════════════════════════════════════════════════════════════
           LIVE COURTROOM CHAMBER VIEW
           ══════════════════════════════════════════════════════════════════ */
        <div className="space-y-6">
          {/* Courtroom Top Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-black/75 backdrop-blur-xl p-3.5 px-5 rounded-2xl border border-amber-500/30 shadow-lg">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* 1. Step Down Button: completely resets the case and closes normally */}
              <button
                type="button"
                onClick={handleStepDown}
                className="apple-glass-pill px-3.5 py-1.5 text-xs text-rose-300 hover:text-white border-rose-500/40 hover:bg-rose-950/50 flex items-center gap-1.5 transition-all cursor-pointer font-medium"
                title="Step down from the speaking podium, reset the whole case and close normally"
              >
                <RotateCcw className="h-3.5 w-3.5 text-rose-400" />
                <span>Step Down (Reset & Close)</span>
              </button>

              {/* 2. Adjourn Session Button: gives user time and saves progress to resume at convenience */}
              <button
                type="button"
                onClick={handleAdjournSession}
                disabled={isSubmittingTurn}
                className="apple-glass-pill px-3.5 py-1.5 text-xs text-amber-300 hover:text-white border-amber-500/40 hover:bg-amber-950/50 flex items-center gap-1.5 transition-all cursor-pointer font-medium"
                title="Adjourn session and save proceedings to resume from where you left off at your convenience"
              >
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                <span>Adjourn Session (Resume Later)</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Gavel Strike Action Trigger */}
              <button
                type="button"
                onClick={triggerGavel}
                className="apple-glass-pill px-3 py-1 text-xs text-amber-300 hover:text-amber-200 border-amber-500/40 flex items-center gap-1.5 cursor-pointer bg-black/50"
                title="Strike Gavel"
              >
                <Gavel className={`h-3.5 w-3.5 ${isGavelStriking ? "animate-bounce text-amber-400" : ""}`} />
                <span>Order in Court</span>
              </button>

              <button
                type="button"
                onClick={handleConcludeSimulation}
                className="bg-amber-400 hover:bg-amber-300 text-black px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer shadow-md transition-all hover:scale-105"
              >
                Conclude Hearing & Evaluate
              </button>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              RETRO PIXEL COURTROOM ARENA (JUDGE, OPPOSITION & CROWD)
              ══════════════════════════════════════════════════════════════════ */}
          <CourtroomPixelScene
            courtTitle={activeTemplate.court}
          opponentLabel={activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "Public Prosecutor" : "Opposing Counsel"}
            isGavelStriking={isGavelStriking}
            onTriggerGavel={triggerGavel}
            latestTurn={turns.length > 0 ? turns[turns.length - 1] : null}
            allTurns={turns}
            inputArgument={inputArgument}
            onInputChange={setInputArgument}
            onSubmitArgument={handleSendArgument}
            isSubmittingTurn={isSubmittingTurn}
            canSubmitArgument={courtroomPhase === "ready"}
            onQuickSubmission={(text) => setInputArgument(text)}
            quickSubmissions={buildCaseQuickSubmissions(activeTemplate)}
            showReadOpposition={courtroomPhase === "opposition_review"}
            onReadOpposition={handleCallTheBench}
          />

          {/* ══════════════════════════════════════════════════════════════════
              COURTROOM SPLIT FLOOR: DEFENSE DOCKET & LIVE TRANSCRIPT
              ══════════════════════════════════════════════════════════════════ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Defense Table Briefcase & Evidence (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Defense Bar Placard Card */}
              <div className="rounded-2xl bg-gradient-to-br from-[#1a110a] via-[#120a05] to-[#0a0502] border-2 border-amber-600/40 p-5 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                    {activeTemplate.legal_field === "Criminal Law" || !activeTemplate.legal_field ? "Defense Counsel Bar (You)" : "Counsel Table (You)"}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {activeTemplate.role || "Advocate for Accused"}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white font-serif">
                  {activeTemplate.title}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed bg-black/40 p-3.5 rounded-xl border border-white/10 font-sans">
                  {activeTemplate.scenario_text}
                </p>
              </div>

              {/* Material Facts Dossier */}
              <div className="rounded-2xl bg-black/70 backdrop-blur-xl border border-amber-500/30 p-5 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                  <FileText className="h-4 w-4 text-amber-400" />
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    Material Facts & Case Record:
                  </h4>
                </div>
                <div className="space-y-2">
                  {activeTemplate.facts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-200 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="h-5 w-5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p>{fact}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statutory Anchor Checklist */}
              <div className="rounded-2xl bg-black/70 backdrop-blur-xl border border-amber-500/30 p-5 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                  <Scale className="h-4 w-4 text-amber-400" />
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    Key Legal Provisions & Precedents:
                  </h4>
                </div>
                <div className="space-y-2">
                  {activeTemplate.key_statutory_points.map((pt, i) => (
                    <div
                      key={i}
                      className="text-xs font-mono text-neutral-200 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2"
                    >
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right: The Live Courtroom Bar & Transcript (7 cols) */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-b from-[#180e07] via-[#0f0905] to-[#080402] border-2 border-amber-500/40 p-5 flex flex-col h-[700px] shadow-2xl relative overflow-hidden">
              {/* Transcript Banner */}
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                    Official Courtroom Transcript & Proceedings
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400">
                  {turns.length} turns on the record
                </span>
              </div>

              {/* Dialogue Transcript Stream */}
              <div ref={transcriptContainerRef} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col gap-4 pr-2">
                {turns.map((t, i) => {
                  if (t.sender === "prosecutor" && turns[i - 1]?.sender === "advocate") return null;
                  const opposition = t.sender === "advocate" && turns[i + 1]?.sender === "prosecutor" ? turns[i + 1] : null;
                  if (opposition) {
                    return (
                      <div key={`exchange-${i}`} className="grid min-w-0 grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 items-start">
                        {renderTranscriptTurn(t, i)}
                        {renderTranscriptTurn(opposition, i + 1)}
                      </div>
                    );
                  }
                  return <div key={`turn-${i}`} className={t.sender === "judge" ? "w-full" : "w-full md:w-1/2"}>{renderTranscriptTurn(t, i)}</div>;
                })}
                {courtroomPhase === "waiting_opposition" && (
                  <div className="col-span-full rounded-xl border border-rose-500/30 bg-rose-950/30 p-3 text-xs text-rose-200" role="status">Opposing counsel is preparing a response to your submission…</div>
                )}
                {(courtroomPhase === "opposition_error" || courtroomPhase === "judge_error") && (
                  <div className="col-span-full rounded-xl border border-rose-500/30 bg-rose-950/30 p-3 space-y-2" role="alert">
                    <p className="text-xs text-rose-200">The courtroom response could not be loaded. Your submission and the existing record are saved.</p>
                    <button type="button" onClick={courtroomPhase === "opposition_error" ? handleRetryOpposition : handleCallTheBench} className="rounded-lg border border-rose-300/30 px-3 py-1.5 text-xs text-white hover:bg-rose-500/15">Retry response</button>
                  </div>
                )}
                {courtroomPhase === "waiting_judge" && (
                  <div className="col-span-full rounded-xl border border-amber-500/30 bg-amber-950/30 p-3 text-xs text-amber-200" role="status">The Bench is considering the exchange…</div>
                )}
              </div>

              {/* Transcript Recording Footer */}
              <div className="mt-4 pt-3 border-t border-amber-500/20 flex flex-wrap items-center justify-between text-[11px] font-mono text-neutral-400 gap-2">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <Mic className="h-3.5 w-3.5 text-amber-400" />
                  <span>Submissions are entered via the Courtroom Podium above</span>
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Official Shorthand Log</span>
                </span>
              </div>
            </div>
          </div>

          {/* Evaluation Result Sheet */}
          {evaluationResult && (
            <div className="rounded-3xl bg-gradient-to-br from-[#24130b] via-[#170c07] to-[#0a0502] border-2 border-amber-500/60 p-6 md:p-8 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xl font-mono shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                    {evaluationResult.score}%
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">Judicial Bench Performance Evaluation</h3>
                    <p className="text-xs text-amber-300/80 font-mono">Assessed by Hon'ble Presiding Judge</p>
                  </div>
                </div>
                <button
                  onClick={() => setEvaluationResult(null)}
                  className="text-xs font-mono text-neutral-400 hover:text-white"
                >
                  Close ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {Object.entries(evaluationResult.breakdown).map(([k, v], i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-black/60 border border-amber-500/30 text-xs">
                    <span className="text-neutral-300 block font-medium">{k}</span>
                    <span className="text-base font-bold text-amber-300 font-mono mt-1 block">{v} / 30 pts</span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 text-xs md:text-sm text-neutral-200 leading-relaxed font-sans space-y-1.5">
                <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block">
                  Judicial Feedback & Coaching Ratio:
                </span>
                <p>{evaluationResult.feedback}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ══════════════════════════════════════════════════════════════════
           COURTROOM TRIAL CATALOG VIEW
           ══════════════════════════════════════════════════════════════════ */
        <div className="space-y-6">
          {/* Adjourned Trial Recovery Card */}
          {adjournedSession && (
            <div className="rounded-3xl bg-gradient-to-r from-[#2c1808] via-[#1a0e05] to-[#100702] border-2 border-amber-400 p-5 md:p-6 shadow-[0_12px_35px_rgba(245,158,11,0.25)] flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden">
              <div className="space-y-2 max-w-xl z-10">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/25 text-amber-200 border border-amber-400/50 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="h-3 w-3 text-amber-300" />
                    <span>Adjourned Court Proceedings</span>
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    Saved {new Date(adjournedSession.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <h3 className="font-serif text-lg md:text-xl font-bold text-white">
                  {adjournedSession.template.title}
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                  You adjourned this session with <strong>{adjournedSession.turns.length} courtroom statements</strong> recorded. You can take your time and resume hearing arguments from where you left off at your convenience.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 z-10">
                <button
                  type="button"
                  onClick={handleResumeAdjournedTrial}
                  className="bg-amber-400 hover:bg-amber-300 text-black px-5 py-2.5 rounded-full text-xs font-extrabold flex items-center gap-2 shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-black" />
                  <span>Resume Trial</span>
                </button>
                <button
                  type="button"
                  onClick={handleDiscardAdjournedSession}
                  className="apple-glass-pill px-3.5 py-2 text-xs text-rose-300 hover:text-white border-rose-500/40 hover:bg-rose-950/40 cursor-pointer transition-colors"
                >
                  Discard
                </button>
              </div>
            </div>
          )}

          {/* Retro Pixel Courtroom Banner Preview */}
          <div className="rounded-3xl bg-gradient-to-r from-[#211107] via-[#140a04] to-[#0d0502] border-2 border-amber-500/40 p-5 md:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="space-y-2 max-w-xl z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono text-amber-300 uppercase font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>16-Bit Interactive Courtroom</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold font-serif text-white">
                Step to the Bar: Argue, Object & Persuade the Court
              </h2>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Experience an interactive courtroom with an animated <strong>Pixel Judge</strong>, opposing counsel responding to your arguments, and a live <strong>Courtroom Spectator Gallery</strong>.
              </p>
            </div>

            <div className="flex items-end gap-3 z-10 shrink-0 bg-black/60 p-3 px-5 rounded-2xl border border-amber-500/30 shadow-inner">
              <div className="text-center">
                <PixelDefenseAvatar />
                <span className="text-[9px] font-mono text-purple-300 block mt-1">Counsel</span>
              </div>
              <div className="text-center scale-125 mx-2">
                <PixelJudgeAvatar />
                <span className="text-[9px] font-mono text-amber-300 block mt-1">Judge</span>
              </div>
              <div className="text-center">
                <PixelOppositionAvatar isObjecting={true} />
                <span className="text-[9px] font-mono text-rose-300 block mt-1">Other Side</span>
              </div>
            </div>
          </div>

          {/* Difficulty and legal-field filters */}
          <div className="space-y-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {["all", "Beginner", "Intermediate", "Advanced"].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-4 py-2 rounded-full font-medium transition-all cursor-pointer ${
                  selectedDifficulty === diff
                    ? "bg-amber-400 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-amber-500/20 bg-black/60"
                }`}
              >
                {diff === "all" ? "All Difficulty Benches" : `${diff} Level`}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs" aria-label="Filter practice cases by legal field">
            {["all", ...Array.from(new Set(templates.map((template) => template.legal_field || "Criminal Law"))).sort()].map((field) => (
              <button
                key={field}
                onClick={() => setSelectedField(field)}
                className={`shrink-0 px-3.5 py-2 rounded-full font-medium transition-all cursor-pointer ${
                  selectedField === field
                    ? "bg-violet-400 text-black font-bold shadow-[0_0_15px_rgba(167,139,250,0.3)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-violet-400/20 bg-black/60"
                }`}
              >
                {field === "all" ? `All Fields (${templates.length})` : field}
              </button>
            ))}
          </div>
          </div>

          {/* Courtroom Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {templates
              .filter(
                (t) =>
                  selectedDifficulty === "all" ||
                  t.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
              )
              .filter((t) => selectedField === "all" || (t.legal_field || "Criminal Law") === selectedField)
              .map((template) => (
                <div
                  key={template.id}
                  className="rounded-3xl bg-gradient-to-br from-[#24130b] via-[#150b06] to-[#0a0502] border-2 border-amber-500/40 hover:border-amber-400 p-6 flex flex-col justify-between space-y-4 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.85)] hover:shadow-[0_15px_35px_rgba(245,158,11,0.2)] hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-200 border border-violet-400/40">
                        {template.legal_field || "Criminal Law"}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        {template.category}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 text-neutral-300 border border-white/10">
                        {template.difficulty}
                      </span>
                    </div>

                    <h3 className="font-serif text-base font-bold text-white leading-snug">
                      {template.title}
                    </h3>

                    <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed font-sans">
                      {template.scenario_text}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[140px]">
                      {template.court.split(",")[0]}
                    </span>
                    <button
                      onClick={() => handleStartSimulation(template)}
                      className="bg-amber-400 hover:bg-amber-300 text-black px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-transform hover:scale-105"
                    >
                      <Play className="h-3 w-3 fill-black" />
                      <span>Enter Court</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
