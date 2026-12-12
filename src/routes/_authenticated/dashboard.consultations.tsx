import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, useMemo, useEffect, useRef } from "react";
import { 
  Phone, MessageSquare, Send, ShieldCheck, User, 
  ArrowRight, Search, FileText, Lock, Scale, Check, CheckCheck,
  RotateCcw, Sparkles, AlertCircle, ShieldAlert, Trash2
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { maskConfidentialPatterns } from "@/lib/privacy-mask";
import { CaseSummaryModal } from "@/components/CaseSummaryViewer";
import type { ConsultationChatMessage } from "@/components/ConsultationChatModal";
import { useTranaCredential } from "@/lib/trana-auth";

interface ConsultationsSearch {
  chat?: string;
}

export const Route = createFileRoute("/_authenticated/dashboard/consultations")({
  validateSearch: (search: Record<string, unknown>): ConsultationsSearch => {
    const chat = search?.["chat"];
    return typeof chat === "string" && chat ? { chat } : {};
  },
  head: () => ({
    meta: [
      { title: "My Consultations — TRANA" },
      { name: "description", content: "Manage your consultation conversations and follow up with verified advocates." },
      { property: "og:title", content: "My Consultations — TRANA" },
    ],
  }),
  component: Consultations,
});

type UnifiedConsultation = {
  id: string;
  lawyerName: string;
  lawyerId?: string | null;
  consultType: "Chat" | "Call";
  status: "Confirmed" | "Requested" | "Denied" | "Completed" | "Cancelled";
  intakeBrief?: string | null;
  lastMessage: string;
  lastUpdated: string;
  timestampSort: number;
  messages: ConsultationChatMessage[];
};

function Consultations() {
  const routeContext = Route.useRouteContext({ strict: false });
  const { user: authUser } = useTranaCredential();
  const user = routeContext?.user || authUser;
  const searchParams = Route.useSearch();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChatId, setSelectedChatId] = useState<string>(searchParams?.chat || "");
  const [inputText, setInputText] = useState("");
  const [showCaseSummary, setShowCaseSummary] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [liveTrigger, setLiveTrigger] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const clientName =
    (user as any)?.name || (user as any)?.user_metadata?.full_name || user?.email?.split("@")[0] || "Citizen Client";

  // 1. Fetch consultations from Supabase database with real-time polling
  const { data: dbData = [], refetch } = useQuery({
    queryKey: ["consultations", user?.id, liveTrigger],
    queryFn: async () => {
      let query = supabase.from("consultations").select("*").order("created_at", { ascending: false });
      if (user?.id && user?.email) {
        query = query.or(`user_id.eq.${user.id},user_id.eq.${user.email}`);
      } else if (user?.id) {
        query = query.eq("user_id", String(user.id));
      } else if (user?.email) {
        query = query.eq("user_id", String(user.email));
      }
      const { data, error } = await query;
      if (error) {
        // Fallback to fetch all if user filtering column mismatch
        const fallback = await supabase.from("consultations").select("*").order("created_at", { ascending: false });
        return fallback.data ?? [];
      }
      return data ?? [];
    },
    refetchInterval: 3500,
  });

  // Listen to same-window and cross-tab storage chat updates
  useEffect(() => {
    function handleUpdate() {
      setLiveTrigger((p) => p + 1);
      refetch();
    }
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("trana_consult_chat_update", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("trana_consult_chat_update", handleUpdate);
    };
  }, [refetch]);

  // Aggregate and deduplicate consultations: strictly ONE chat per lawyer
  const consultations: UnifiedConsultation[] = useMemo(() => {
    const list: UnifiedConsultation[] = [];
    const seenLawyerKeys = new Set<string>();

    // 1. Process Supabase rows
    (dbData || []).forEach((row) => {
      if (!row || !row.id) return;
      const lawyerKey = (row.lawyer_name || "").toLowerCase().replace(/^adv\.?\s*/i, "").trim();
      if (!lawyerKey || seenLawyerKeys.has(lawyerKey)) return;
      seenLawyerKeys.add(lawyerKey);

      const briefText = row.intake_brief || row.note || "";
      const rawStored = typeof window !== "undefined" 
        ? localStorage.getItem(`trana_consult_chat_${row.id}`) || localStorage.getItem(`trana_consult_chat_REF-${row.id.slice(0, 8).toUpperCase()}`)
        : null;

      let msgs: ConsultationChatMessage[] = [];

      // Check row.note for JSON message array
      if (row.note) {
        try {
          const parsed = JSON.parse(row.note);
          if (Array.isArray(parsed) && parsed.length > 0) {
            msgs = parsed;
          }
        } catch {
          // note is plain text brief
        }
      }

      // Check localStorage cache
      if (msgs.length === 0 && rawStored) {
        try {
          const parsed = JSON.parse(rawStored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            msgs = parsed;
          }
        } catch {}
      }

      // Default system message if brand new
      if (msgs.length === 0) {
        msgs.push({
          id: `msg-sys-${row.id}`,
          sender: "system",
          senderName: "TRANA Secure Relay",
          text: `Confidential consultation channel established with ${row.lawyer_name || "Advocate Counsel"}.`,
          timestamp: row.created_at ? new Date(row.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Active",
        });
      }

      const stLower = (row.status || "requested").toLowerCase();
      const statusLabel =
        stLower === "completed"
          ? "Completed"
          : stLower === "confirmed"
          ? "Confirmed"
          : stLower === "denied"
          ? "Denied"
          : stLower === "cancelled"
          ? "Cancelled"
          : "Requested";

      const lastMsg = msgs[msgs.length - 1]?.text || "Consultation channel opened.";
      const sortTime = row.created_at ? new Date(row.created_at).getTime() : 0;

      list.push({
        id: row.id,
        lawyerName: row.lawyer_name || "Advocate Counsel",
        lawyerId: row.lawyer_id,
        consultType: row.consult_type?.toLowerCase() === "call" ? "Call" : "Chat",
        status: statusLabel,
        intakeBrief: briefText,
        lastMessage: lastMsg,
        lastUpdated: row.created_at ? new Date(row.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Today",
        timestampSort: sortTime,
        messages: msgs,
      });
    });

    // 2. Also check local referrals if not already in list
    if (typeof window !== "undefined") {
      try {
        const localReferrals = JSON.parse(localStorage.getItem("trana_client_referrals") || "[]");
        (localReferrals || []).forEach((r: any) => {
          if (!r || !r.lawyerName) return;
          const lawyerKey = r.lawyerName.toLowerCase().replace(/^adv\.?\s*/i, "").trim();
          if (seenLawyerKeys.has(lawyerKey)) return;
          seenLawyerKeys.add(lawyerKey);

          const consultId = r.id || `REF-${Date.now().toString(36)}`;
          const rawStored = localStorage.getItem(`trana_consult_chat_${consultId}`);
          let msgs: ConsultationChatMessage[] = [];
          if (rawStored) {
            try {
              const parsed = JSON.parse(rawStored);
              if (Array.isArray(parsed) && parsed.length > 0) msgs = parsed;
            } catch {}
          }

          if (msgs.length === 0) {
            msgs.push({
              id: `msg-sys-${consultId}`,
              sender: "system",
              senderName: "TRANA Secure Relay",
              text: `Confidential consultation channel established with ${r.lawyerName}.`,
              timestamp: r.date || "Today",
            });
          }

          list.push({
            id: consultId,
            lawyerName: r.lawyerName,
            lawyerId: r.lawyerId,
            consultType: r.consultationType === "Call" ? "Call" : "Chat",
            status: "Confirmed",
            intakeBrief: r.intakeBrief,
            lastMessage: msgs[msgs.length - 1]?.text || r.summary || "Channel active",
            lastUpdated: r.date || "Today",
            timestampSort: r.created_at ? new Date(r.created_at).getTime() : 0,
            messages: msgs,
          });
        });
      } catch {}
    }

    return list.sort((a, b) => b.timestampSort - a.timestampSort);
  }, [dbData]);

  // Keep selected chat in sync with URL search param or fallback to first
  useEffect(() => {
    if (consultations.length > 0) {
      if (searchParams?.chat && consultations.some((c) => c.id === searchParams.chat)) {
        setSelectedChatId(searchParams.chat);
      } else if (!selectedChatId || !consultations.some((c) => c.id === selectedChatId)) {
        if (consultations[0]?.id) {
          setSelectedChatId(consultations[0].id);
        }
      }
    }
  }, [consultations, searchParams?.chat, selectedChatId]);

  // Active selected consultation
  const activeChat = useMemo(() => {
    return consultations.find((c) => c.id === selectedChatId) || consultations[0] || null;
  }, [consultations, selectedChatId]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages, selectedChatId]);

  // Mark active chat as read by citizen
  useEffect(() => {
    if (activeChat?.id) {
      localStorage.setItem(`trana_citizen_last_read_${activeChat.id}`, String(Date.now()));
      const bareId = activeChat.id.replace(/^REF-/, "").replace(/^CONN-/, "");
      localStorage.setItem(`trana_citizen_last_read_${bareId}`, String(Date.now()));
      window.dispatchEvent(new Event("trana_unread_count_update"));
    }
  }, [activeChat?.id, activeChat?.messages?.length]);

  // Switch chat
  function handleSelectChat(id: string) {
    setSelectedChatId(id);
    navigate({
      to: "/dashboard/consultations",
      search: { chat: id },
    });
  }

  // Send a message in the selected advocate consultation
  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!inputText.trim() || !activeChat) return;

    // Strict Anti-Evasion Privacy Masking (phone numbers, digit strings, Morse code)
    const maskedText = maskConfidentialPatterns(inputText.trim());

    const newMessage: ConsultationChatMessage = {
      id: `msg-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      sender: "client",
      senderName: clientName,
      text: maskedText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [...activeChat.messages, newMessage];
    setInputText("");

    // 1. Save to localStorage cache
    try {
      localStorage.setItem(`trana_consult_chat_${activeChat.id}`, JSON.stringify(updated));
      const chatIndex = JSON.parse(localStorage.getItem("trana_all_consultation_chats_index") || "{}");
      chatIndex[activeChat.id] = {
        consultationId: activeChat.id,
        clientName,
        lawyerName: activeChat.lawyerName,
        consultationType: activeChat.consultType,
        status: activeChat.status,
        lastMessage: maskedText,
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem("trana_all_consultation_chats_index", JSON.stringify(chatIndex));
    } catch {}

    // 2. Persist to Supabase database so advocate and founders monitor receive it online
    try {
      // First update by exact consultation id
      const { data: updatedRows } = await supabase
        .from("consultations")
        .update({ note: JSON.stringify(updated) })
        .eq("id", activeChat.id)
        .select("id");

      // If no row updated, try updating by lawyer name / user id or insert new
      if (!updatedRows || updatedRows.length === 0) {
        const bareId = activeChat.id.replace(/^REF-/, "");
        const { data: altRows } = await supabase
          .from("consultations")
          .update({ note: JSON.stringify(updated) })
          .or(`id.eq.${bareId},lawyer_name.ilike.%${activeChat.lawyerName}%`)
          .select("id");

        if (!altRows || altRows.length === 0) {
          // Row does not exist yet in database, insert it now so it is permanently stored online
          await supabase.from("consultations").insert({
            id: activeChat.id,
            user_id: user?.id ? String(user.id) : (user?.email || "anonymous"),
            lawyer_id: activeChat.lawyerId || null,
            lawyer_name: activeChat.lawyerName,
            consult_type: activeChat.consultType.toLowerCase(),
            status: "confirmed",
            note: JSON.stringify(updated),
            intake_brief: activeChat.intakeBrief || "",
          });
        }
      }
    } catch (err) {
      console.warn("Could not save to Supabase:", err);
    }

    // 3. Trigger live synchronization
    window.dispatchEvent(new Event("trana_consult_chat_update"));
    window.dispatchEvent(new StorageEvent("storage", { key: `trana_consult_chat_${activeChat.id}` }));
    refetch();
  }

  // Conclude / Switch Lawyer action
  function handleConcludeSession() {
    setShowLeaveConfirm(true);
  }

  async function executeConcludeSession() {
    if (!activeChat) return;
    setShowLeaveConfirm(false);

    const notice: ConsultationChatMessage = {
      id: `msg-conclude-${Date.now()}`,
      sender: "system",
      senderName: "TRANA Secure Relay",
      text: `Consultation session with ${activeChat.lawyerName} concluded by client. Client is free to consult another legal professional.`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [...activeChat.messages, notice];

    try {
      await supabase
        .from("consultations")
        .update({ status: "cancelled", note: JSON.stringify(updated) })
        .eq("id", activeChat.id);
    } catch {}

    try {
      localStorage.setItem(`trana_consult_chat_${activeChat.id}`, JSON.stringify(updated));
      if (user?.id) {
        localStorage.removeItem(`trana_requested_lawyers_${user.id}`);
      }
    } catch {}

    qc.invalidateQueries({ queryKey: ["consultations"] });
    qc.invalidateQueries({ queryKey: ["citizen-consultations-lock"] });
    window.dispatchEvent(new Event("trana_consult_chat_update"));
    toast.info(`Session with ${activeChat.lawyerName} concluded. Redirecting to directory.`);
    navigate({ to: "/dashboard/lawyers" });
  }

  async function handleDeleteChat() {
    if (!activeChat) return;
    if (!confirm(`Are you sure you want to permanently delete this chat conversation with ${activeChat.lawyerName}?`)) return;

    try {
      localStorage.removeItem(`trana_consult_chat_${activeChat.id}`);
      const bareId = activeChat.id.replace(/^REF-/, "").replace(/^CONN-/, "");
      localStorage.removeItem(`trana_consult_chat_${bareId}`);

      const chatIndex = JSON.parse(localStorage.getItem("trana_all_consultation_chats_index") || "{}");
      delete chatIndex[activeChat.id];
      delete chatIndex[bareId];
      localStorage.setItem("trana_all_consultation_chats_index", JSON.stringify(chatIndex));

      if (user?.id) {
        localStorage.removeItem(`trana_requested_lawyers_${user.id}`);
      }
    } catch {}

    try {
      const bareId = activeChat.id.replace(/^REF-/, "").replace(/^CONN-/, "");
      await supabase
        .from("consultations")
        .update({ status: "cancelled", note: JSON.stringify([]) })
        .or(`id.eq.${activeChat.id},id.eq.${bareId}`);
    } catch {}

    setSelectedChatId("");
    qc.invalidateQueries({ queryKey: ["consultations"] });
    qc.invalidateQueries({ queryKey: ["citizen-consultations-lock"] });
    window.dispatchEvent(new Event("trana_consult_chat_update"));
    toast.success("Chat conversation deleted.");
  }

  // Filter conversations list by search
  const filteredList = useMemo(() => {
    if (!searchQuery.trim()) return consultations;
    const q = searchQuery.toLowerCase();
    return consultations.filter(
      (c) =>
        c.lawyerName.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q)
    );
  }, [consultations, searchQuery]);

  // Render text cleanly
  function renderMaskedText(text: string) {
    return <span>{text}</span>;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="mb-2 text-[10px] font-mono uppercase tracking-[0.18em] text-sky-300">Private advocate communication</p>
          <h1 className="font-display text-3xl leading-tight text-white md:text-4xl">My Consultations</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            Manage your conversations with advocates, review case briefs, and send follow-up messages.
          </p>
        </div>

        <div className="flex w-full items-center sm:w-auto">
          <Link
            to="/dashboard/lawyers"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-sky-300/40 hover:bg-white/[0.1] sm:w-auto"
          >
            <span>Find an Advocate</span>
          </Link>
        </div>
      </div>

      {/* Advocate consultation workspace */}
      {consultations.length === 0 ? (
        <div className="apple-glass-card flex min-h-[min(58vh,460px)] flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center sm:p-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-200">
            <MessageSquare className="h-8 w-8" />
          </div>
          <h3 className="font-display text-2xl text-white">No consultations yet</h3>
          <p className="max-w-md text-sm leading-6 text-neutral-400">
            Your conversations with advocates will appear here. Choose a verified professional to request an in-app or telephonic consultation.
          </p>
          <Link
            to="/dashboard/lawyers"
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
          >
            Browse Verified Lawyers
          </Link>
        </div>
      ) : (
        <div className="relative flex h-[calc(100dvh-11rem)] min-h-[28rem] max-h-[55rem] min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f]/75 shadow-2xl backdrop-blur-2xl md:flex-row">
          {/* LEFT: Consultation directory */}
          <div className="flex h-[36%] min-h-[10rem] min-w-0 shrink-0 flex-col border-b border-white/10 bg-white/[0.025] md:h-auto md:w-[340px] md:border-b-0 md:border-r lg:w-[370px]">
            {/* Search Input */}
            <div className="border-b border-white/10 p-3">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-sky-200">Your advocate conversations</span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] font-mono text-neutral-400">{consultations.length}</span>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search chats or lawyers..."
                  aria-label="Search consultations"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="min-h-10 w-full rounded-xl border border-white/10 bg-black/25 py-2 pl-9 pr-3 font-sans text-xs text-white placeholder:text-neutral-500 transition-colors focus:border-sky-300/40 focus:outline-none focus:ring-2 focus:ring-sky-300/10"
                />
              </div>
            </div>

            {/* Chats List */}
            <div className="min-h-0 flex-1 divide-y divide-white/[0.06] overflow-y-auto">
              {filteredList.length === 0 && (
                <p className="px-4 py-8 text-center text-xs leading-5 text-neutral-500">
                  {searchQuery.trim() ? "No consultations match that search." : "Your consultations will appear here."}
                </p>
              )}
              {filteredList.map((c) => {
                const isSelected = c.id === activeChat?.id;
                const initial = (c.lawyerName || "Advocate").replace(/^adv\.?\s*/i, "").charAt(0) || "A";
                const lastRead = Number(localStorage.getItem(`trana_citizen_last_read_${c.id}`)) || 0;
                const updatedTime = c.lastUpdated ? new Date(c.lastUpdated).getTime() : 0;
                const isUnread = Boolean(
                  updatedTime > lastRead && 
                  c.lastMessage && 
                  !c.lastMessage.includes("Zero Evasion Guard") && 
                  !c.lastMessage.includes("Confidential consultation channel")
                );

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectChat(c.id)}
                    aria-current={isSelected ? "page" : undefined}
                    className={`flex w-full items-start gap-3 border-l-2 p-3.5 text-left transition-colors ${
                      isSelected
                        ? "border-sky-300/70 bg-sky-300/[0.08]"
                        : "border-transparent hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-300/20 bg-sky-300/10 text-sm font-bold uppercase text-sky-100">
                        {initial}
                      </div>
                      {isUnread && (
                        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#121216] bg-emerald-400" />
                      )}
                    </div>

                    {/* Chat Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="min-w-0 truncate text-xs font-semibold text-white">
                            {c.lawyerName}
                          </span>
                          {isUnread && (
                            <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-1.5 py-0.5 text-[9px] font-mono font-semibold text-emerald-200">
                              New Message
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 text-[0.65rem] font-mono text-neutral-500">
                          {c.lastUpdated}
                        </span>
                      </div>

                      <p className="mt-0.5 truncate font-sans text-[0.72rem] text-neutral-400">
                        {c.lastMessage}
                      </p>

                      <div className="flex items-center justify-between gap-1 mt-1.5 font-mono text-[0.6rem]">
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 uppercase text-neutral-300">
                          {c.consultType}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 uppercase ${
                            c.status === "Confirmed"
                              ? "border-emerald-500/50 text-emerald-300 bg-emerald-950/20"
                              : c.status === "Cancelled" || c.status === "Denied"
                              ? "border-red-500/50 text-red-300 bg-red-950/20"
                              : "border-amber-500/50 text-amber-300 bg-amber-950/20"
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Human advocate-client conversation */}
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-black/10">
            {activeChat ? (
              <>
                {/* Active Chat Header */}
                <div className="flex shrink-0 flex-col gap-3 border-b border-white/10 bg-white/[0.035] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sky-300/20 bg-sky-300/10 text-sm font-bold uppercase text-sky-100">
                      {(activeChat.lawyerName || "Advocate").replace(/^adv\.?\s*/i, "").charAt(0) || "A"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="font-semibold text-sm text-white truncate">
                          {activeChat.lawyerName}
                        </h2>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-2 py-0.5 text-[0.62rem] font-mono uppercase tracking-wide text-emerald-100">
                          <ShieldCheck className="h-3 w-3" />
                          Verified
                        </span>
                      </div>
                      <p className="truncate text-[0.65rem] text-neutral-400">
                        Private consultation · {activeChat.consultType === "Call" ? "Phone" : "Written"} communication
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 shrink-0 flex-wrap items-center justify-start gap-1.5 sm:justify-end sm:gap-2">
                    <span className={`mr-auto inline-flex min-h-9 items-center rounded-full border px-2.5 text-[9px] font-mono uppercase tracking-wide sm:mr-0 ${
                      activeChat.status === "Confirmed"
                        ? "border-emerald-200/20 bg-emerald-200/[0.06] text-emerald-100"
                        : activeChat.status === "Cancelled" || activeChat.status === "Denied"
                          ? "border-rose-200/20 bg-rose-200/[0.05] text-rose-100"
                          : activeChat.status === "Completed"
                            ? "border-sky-200/20 bg-sky-200/[0.05] text-sky-100"
                            : "border-amber-200/20 bg-amber-200/[0.05] text-amber-100"
                    }`}>
                      {activeChat.status}
                    </span>
                    {activeChat.intakeBrief && (
                      <button
                        type="button"
                        onClick={() => setShowCaseSummary(true)}
                      aria-label="View case brief"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-xs text-white transition-colors hover:border-sky-300/30 hover:bg-white/[0.08] sm:px-3"
                      >
                        <FileText className="h-3.5 w-3.5 text-neutral-300" />
                        <span className="hidden sm:inline">Case Brief</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleConcludeSession}
                      aria-label="Conclude consultation"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-xs text-neutral-300 transition-colors hover:border-amber-300/30 hover:bg-amber-300/[0.06] hover:text-amber-100 sm:px-3"
                      title="Conclude representation to consult another advocate"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Conclude</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDeleteChat}
                      aria-label="Delete consultation chat"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-300/15 bg-rose-300/[0.04] px-2.5 text-xs text-neutral-300 transition-colors hover:border-rose-300/35 hover:bg-rose-300/[0.08] hover:text-rose-100 sm:px-3"
                      title="Permanently delete this chat conversation"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Delete Chat</span>
                    </button>
                  </div>
                </div>

                {/* Privileged Relay Banner */}
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.08] bg-black/10 px-4 py-2.5 text-[0.68rem] text-neutral-400 sm:items-center">
                  <div className="flex min-w-0 items-start gap-2 sm:items-center">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300 sm:mt-0" />
                    <span className="leading-5">Confidential consultation channel with your selected advocate.</span>
                  </div>
                  <span className="hidden shrink-0 sm:inline">Contact your legal representative in this conversation.</span>
                </div>

                {/* Messages Feed */}
                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-transparent p-3 sm:p-4 md:p-6">
                  {activeChat.messages.length === 0 && (
                    <div className="flex h-full min-h-32 items-center justify-center p-6 text-center">
                      <p className="max-w-sm text-sm leading-6 text-neutral-400">
                        No messages yet. Send a message to {activeChat.lawyerName} to begin your consultation.
                      </p>
                    </div>
                  )}
                  {activeChat.messages.map((msg, msgIdx) => {
                    if (!msg) return null;
                    const msgKey = msg.id || `msg-${msgIdx}`;
                    if (msg.sender === "system") {
                      return (
                        <div key={msgKey} className="flex justify-center my-1.5">
                          <div className="flex max-w-md items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-center text-[0.68rem] font-mono text-neutral-400 shadow-sm">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span>{msg.text}</span>
                          </div>
                        </div>
                      );
                    }

                    const isClient = msg.sender === "client";
                    const senderLabel = isClient
                      ? "You"
                      : msg.senderName && !["lawyer", "advocate", "assistant"].includes(msg.senderName.trim().toLowerCase())
                        ? msg.senderName
                        : activeChat.lawyerName;

                    return (
                      <div
                        key={msgKey}
                        className={`flex flex-col ${isClient ? "items-end" : "items-start"}`}
                      >
                        <div className={`mb-1.5 flex items-center gap-2 ${isClient ? "flex-row-reverse" : ""}`}>
                          <div className={`flex h-7 w-7 items-center justify-center rounded-full border ${isClient ? "border-sky-300/20 bg-sky-300/10 text-sky-200" : "border-purple-300/20 bg-purple-300/10 text-purple-200"}`}>
                            {isClient ? <User className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
                          </div>
                          <div className={`flex flex-col ${isClient ? "items-end" : "items-start"}`}>
                            <div className="flex items-center gap-2">
                              <span className={`text-[11px] font-semibold ${isClient ? "text-sky-100" : "text-purple-100"}`}>
                                {senderLabel}
                              </span>
                              <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider ${isClient ? "bg-sky-300/10 text-sky-200/75" : "bg-purple-300/10 text-purple-200/75"}`}>
                                {isClient ? "Client" : "Advocate"}
                              </span>
                            </div>
                            {msg.timestamp && <span className="mt-0.5 text-[9px] font-mono text-neutral-500">{msg.timestamp}</span>}
                          </div>
                        </div>

                        <div
                          className={`max-w-[92%] whitespace-pre-wrap break-words [overflow-wrap:anywhere] rounded-2xl px-4 py-3 text-[13px] leading-6 sm:max-w-[88%] sm:px-5 md:max-w-[76%] md:text-sm ${
                            isClient
                              ? "rounded-tr-md border border-sky-300/20 bg-sky-300/[0.08] text-white shadow-md"
                              : "rounded-tl-md border border-purple-300/15 bg-[#17131f]/90 text-neutral-100 shadow-md"
                          }`}
                        >
                          {renderMaskedText(msg.text)}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Advocate message composer */}
                <form
                  onSubmit={handleSendMessage}
                  className="flex shrink-0 items-center gap-2 border-t border-white/10 bg-white/[0.035] p-3"
                >
                  <input
                    type="text"
                    aria-label="Message your advocate. Phone numbers and number sequences are masked automatically."
                    placeholder="Write a confidential message…"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/25 px-4 py-3 text-xs text-white placeholder:text-neutral-500 transition-colors focus:border-sky-300/40 focus:outline-none focus:ring-2 focus:ring-sky-300/10 md:text-sm"
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="h-11 w-11 rounded-full bg-white hover:bg-neutral-200 text-black flex items-center justify-center transition-colors disabled:opacity-30 shrink-0"
                    title="Send message"
                    aria-label="Send message to advocate"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200/15 bg-sky-200/[0.05] text-sky-100">
                  <Lock className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl text-white">Select a consultation</h3>
                <p className="max-w-sm text-sm leading-6 text-neutral-400">
                  Choose an advocate conversation to review the discussion and send a follow-up message.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Case Summary Brief Modal */}
      {showCaseSummary && activeChat && (
        <CaseSummaryModal
          isOpen={showCaseSummary}
          onClose={() => setShowCaseSummary(false)}
          clientName={clientName}
          matterType="Legal Consultation Brief"
          consultationType={activeChat.consultType}
          content={activeChat.intakeBrief || "No additional brief attached to this consultation."}
        />
      )}

      {/* Leave Consultation Confirmation Modal */}
      {showLeaveConfirm && activeChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="max-w-md w-full rounded-2xl border border-red-500/40 bg-[#16161a] p-6 shadow-2xl text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-400">
              <RotateCcw className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                You are leaving this consultation chat
              </h3>
              <p className="mt-2 text-xs text-neutral-300 leading-relaxed">
                You are about to conclude your consultation session with Advocate {activeChat.lawyerName}. Leaving will mark this matter complete and unlock the directory so you can consult another legal professional.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowLeaveConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Cancel (Stay in Chat)
              </button>
              <button
                type="button"
                onClick={executeConcludeSession}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 transition-colors cursor-pointer shadow-lg shadow-red-900/30"
              >
                Yes, Leave Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
