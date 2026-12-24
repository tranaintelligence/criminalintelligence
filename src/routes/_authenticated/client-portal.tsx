import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Check, FileText, LockKeyhole, MessageCircle, RefreshCw, Scale, ShieldCheck, Upload, UserRound } from "lucide-react";
import { toast } from "sonner";
import { useTranaCredential } from "@/lib/trana-auth";
import { acceptPortalInvite, downloadPortalDocument, getPortalOverview, markPortalMessagesRead, PortalCase, PortalOverview, requestPortalAppointment, sendPortalMessage, updatePortalAppointment, uploadPortalDocument } from "@/lib/client-portal";

export const Route = createFileRoute("/_authenticated/client-portal")({
  validateSearch: (search: Record<string, unknown>) => ({ invite: typeof search["invite"] === "string" ? search["invite"] : undefined }),
  head: () => ({ meta: [{ title: "Client Portal — TRANA" }, { name: "description", content: "Securely view information shared by your advocate." }] }),
  component: ClientPortalPage,
});

type Section = "Overview" | "My Cases" | "Documents" | "Messages" | "Appointments";
const sections: Section[] = ["Overview", "My Cases", "Documents", "Messages", "Appointments"];
const panel = "rounded-2xl border border-white/10 bg-[#101014]/90 p-5 shadow-xl shadow-black/20";

function ClientPortalPage() {
  const { credential, user } = useTranaCredential();
  const { invite } = Route.useSearch();
  const [data, setData] = useState<PortalOverview | null>(null);
  const [section, setSection] = useState<Section>("Overview");
  const [message, setMessage] = useState("");
  const [appointmentNote, setAppointmentNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [selectedCase, setSelectedCase] = useState("");

  async function refresh() {
    if (!credential) return;
    setLoading(true);
    try { setData(await getPortalOverview(credential)); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not load the client portal."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, [credential]);
  useEffect(() => { if (section !== "Messages" || !credential || !data) return; const ids = [...new Set(data.messages.filter((item) => item.sender_email !== user?.email && !item.read).map((item) => item.engagement_id))]; for (const id of ids) void markPortalMessagesRead(credential, id); }, [section, credential, data?.messages.length, user?.email]);
  useEffect(() => {
    if (!invite || !credential) return;
    setBusy(true);
    void acceptPortalInvite(credential, invite).then(() => { toast.success("Invitation accepted. Your advocate’s shared information is ready."); window.history.replaceState({}, "", "/client-portal"); return refresh(); })
      .catch((error) => toast.error(error instanceof Error ? error.message : "Could not accept this invitation."))
      .finally(() => setBusy(false));
  }, [invite, credential]);

  const cases = data?.cases || [];
  const appointments = data?.appointments || [];
  const pendingDocs = (data?.documents || []).filter((item) => item.direction === "request" || item.status === "requires_resubmission" || item.status === "pending_review");
  const upcoming = appointments.filter((item) => item.status === "confirmed" && item.scheduled_at && new Date(item.scheduled_at) >= new Date());
  const activeCase = useMemo(() => cases.find((item) => item.cnr === selectedCase) || cases[0], [cases, selectedCase]);

  async function postMessage() {
    if (!credential || !activeCase || !message.trim()) return;
    setBusy(true);
    try { await sendPortalMessage(credential, activeCase.engagement_id!, message.trim(), activeCase.cnr); setMessage(""); await refresh(); toast.success("Message sent to your advocate."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Message could not be sent."); }
    finally { setBusy(false); }
  }
  async function upload(file?: File) {
    if (!credential || !activeCase || !file) return;
    setBusy(true);
    try { await uploadPortalDocument(credential, activeCase.engagement_id!, activeCase.cnr, file); await refresh(); toast.success("Document submitted for advocate review."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed."); }
    finally { setBusy(false); }
  }
  async function requestAppointment() {
    if (!credential || !activeCase) return;
    setBusy(true);
    try { await requestPortalAppointment(credential, { engagement_id: activeCase.engagement_id!, case_cnr: activeCase.cnr, mode: "Online", note: appointmentNote.trim() }); setAppointmentNote(""); await refresh(); toast.success("Consultation request sent. It is not confirmed until your advocate responds."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Request failed."); }
    finally { setBusy(false); }
  }

  return <main className="min-h-screen bg-[#08080b] px-4 py-7 text-white sm:px-7 lg:px-10">
    <div className="mx-auto max-w-6xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div><div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-[.22em] text-violet-300"><Scale className="h-4 w-4" /> TRANA · Client Portal</div><h1 className="text-3xl font-serif sm:text-4xl">Your legal matters, connected.</h1><p className="mt-2 max-w-2xl text-sm text-neutral-400">Information and documents your advocate has chosen to share with you.</p></div>
        <div className="flex items-center gap-3"><span className="hidden text-right text-xs text-neutral-400 sm:block">Signed in as<br/><b className="text-neutral-200">{user?.email}</b></span><button onClick={() => void refresh()} className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10" aria-label="Refresh portal"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></button><Link to="/dashboard" className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-neutral-300 hover:bg-white/5">Citizens Dashboard</Link></div>
      </header>
      <div className="mb-5 flex gap-2 overflow-x-auto border-b border-white/10 pb-3">{sections.map((item) => <button key={item} onClick={() => setSection(item)} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition ${section === item ? "bg-violet-500/20 text-violet-100 ring-1 ring-violet-400/30" : "text-neutral-400 hover:bg-white/5 hover:text-white"}`}>{item}</button>)}</div>

      {loading && !data ? <div className={`${panel} text-sm text-neutral-400`}>Loading your secure portal…</div> : !cases.length ? <div className={`${panel} mx-auto max-w-2xl py-12 text-center`}><LockKeyhole className="mx-auto mb-4 h-9 w-9 text-violet-300"/><h2 className="text-xl font-serif">No active case access yet</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-neutral-400">This portal only opens after you accept an invitation sent to this email by your advocate. Ask your advocate to invite you and share the relevant case.</p>{invite && busy ? <p className="mt-4 text-sm text-violet-200">Verifying invitation…</p> : null}<p className="mt-5 text-xs text-neutral-500">An enquiry or referral does not create an advocate-client relationship.</p></div> : <>
        {section === "Overview" && <><div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Shared cases" value={String(cases.length)} icon={<Scale/>}/><Stat label="Pending documents" value={String(pendingDocs.length)} icon={<FileText/>}/><Stat label="Upcoming appointments" value={String(upcoming.length)} icon={<CalendarDays/>}/><Stat label="Unread messages" value={String((data?.messages || []).filter((item) => !item.read && item.sender_email !== user?.email).length)} icon={<MessageCircle/>}/></div><div className="grid gap-5 lg:grid-cols-[1.3fr_.7fr]"><section className={panel}><Heading title="My Cases"/><CaseList cases={cases.slice(0, 4)} onSelect={(cnr) => { setSelectedCase(cnr); setSection("My Cases"); }}/></section><section className={panel}><Heading title="Recent updates"/>{data?.updates.length ? data.updates.slice(0, 5).map((item) => <div key={item.id} className="border-b border-white/5 py-3 last:border-0"><p className="text-xs text-violet-200">{item.case_cnr}</p><p className="mt-1 text-sm text-neutral-300">{item.body}</p><time className="mt-2 block text-[11px] text-neutral-500">{new Date(item.created_at).toLocaleString()}</time></div>) : <Empty>No case updates have been shared yet.</Empty>}</section></div></>}
        {section === "My Cases" && <div className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]"><section className={panel}><Heading title="Cases shared with you"/><CaseList cases={cases} onSelect={setSelectedCase} selected={activeCase?.cnr}/></section>{activeCase && <section className={panel}><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-mono text-xs text-violet-300">{activeCase.formatted_cnr || activeCase.cnr}</p><h2 className="mt-1 text-2xl font-serif">{activeCase.case_type} · {activeCase.case_number}</h2></div><span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">{activeCase.case_status}</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{[["Court", activeCase.court_name], ["Judge", activeCase.judge], ["Parties", `${activeCase.petitioner} v. ${activeCase.respondent}`], ["Stage", activeCase.current_stage], ["Next shared hearing", activeCase.next_hearing_date], ["Purpose", activeCase.hearing_purpose]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/5 bg-white/[.025] p-3"><p className="text-[10px] uppercase tracking-wider text-neutral-500">{label}</p><p className="mt-1 text-sm text-neutral-200">{value || "Not shared"}</p></div>)}</div>{activeCase.last_order_summary && <div className="mt-4 rounded-xl border border-white/5 p-4"><p className="text-xs text-neutral-500">Shared latest order · {activeCase.last_order_date || "date not provided"}</p><p className="mt-2 text-sm leading-6 text-neutral-300">{activeCase.last_order_summary}</p></div>}<p className="mt-4 text-[11px] text-neutral-500">This is a restricted view of the advocate’s Case Tracker. Internal strategy, chamber notes and unshared documents are not included.</p></section>}</div>}
        {section === "Documents" && <div className="grid gap-5 lg:grid-cols-[.75fr_1.25fr]"><section className={panel}><Heading title="Submit a document"/><label className="mb-3 block text-xs text-neutral-400">Choose a shared case<select value={activeCase?.cnr || ""} onChange={(event) => setSelectedCase(event.target.value)} className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-sm text-white">{cases.map((item) => <option key={item.cnr} value={item.cnr}>{item.case_number} · {item.case_type}</option>)}</select></label><label className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-violet-300/30 bg-violet-500/5 px-4 py-5 text-sm text-violet-100 hover:bg-violet-500/10 ${busy ? "pointer-events-none opacity-50" : ""}`}><Upload className="h-4 w-4"/>Upload requested file<input type="file" className="sr-only" onChange={(event) => void upload(event.target.files?.[0])}/></label><p className="mt-2 text-[11px] leading-5 text-neutral-500">PDF, DOC/DOCX, TXT, PNG, JPG, WEBP · up to 10 MB. Files are encrypted at rest on the server.</p></section><section className={panel}><Heading title="Shared documents & requests"/>{data?.documents.length ? data.documents.map((doc) => <div key={doc.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 py-3 last:border-0"><div className="min-w-0"><p className="truncate text-sm text-neutral-100">{doc.filename}</p><p className="mt-1 text-xs text-neutral-500">{doc.case_cnr} · {doc.direction === "request" ? "Requested" : doc.direction === "client_upload" ? "Your submission" : "Shared by advocate"} · {doc.status.replaceAll("_", " ")}</p>{doc.note && <p className="mt-1 text-xs text-amber-200">{doc.note}</p>}</div>{(doc.direction === "advocate_share" || (doc.direction === "client_upload" && doc.status === "accepted")) ? <button onClick={async () => { try { const blob = await downloadPortalDocument(credential!, doc.id); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = doc.filename; a.click(); URL.revokeObjectURL(url); } catch (error) { toast.error(error instanceof Error ? error.message : "Download failed."); } }} className="rounded-lg border border-white/10 px-3 py-2 text-xs hover:bg-white/5">Download</button> : null}</div>) : <Empty>No documents or requests have been shared.</Empty>}</section></div>}
        {section === "Messages" && <section className={`${panel} mx-auto max-w-4xl`}><Heading title="Messages with your advocate"/><div className="mb-4 max-h-[52vh] space-y-3 overflow-y-auto">{data?.messages.length ? data.messages.map((item) => <div key={item.id} className={`max-w-[85%] rounded-2xl border p-3 ${item.sender_email === user?.email ? "ml-auto border-violet-400/20 bg-violet-500/10" : "border-white/10 bg-white/[.035]"}`}><p className="whitespace-pre-wrap text-sm leading-6 text-neutral-200">{item.body}</p><p className="mt-2 text-[10px] text-neutral-500">{item.sender_email === user?.email ? "You" : "Your advocate"} · {new Date(item.created_at).toLocaleString()} {item.case_cnr ? `· ${item.case_cnr}` : ""}</p></div>) : <Empty>No messages yet.</Empty>}</div><textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={5000} rows={3} placeholder="Write a message to your advocate…" className="w-full rounded-xl border border-white/10 bg-black/30 p-3 text-sm outline-none focus:border-violet-300/50"/><div className="mt-3 flex justify-end"><button disabled={busy || !message.trim()} onClick={() => void postMessage()} className="rounded-xl bg-violet-400 px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-40">Send message</button></div><p className="mt-3 text-[11px] text-neutral-500">Messages are visible only to you and your linked advocate. Avoid sending urgent emergency requests here.</p></section>}
        {section === "Appointments" && <div className="grid gap-5 lg:grid-cols-[.7fr_1.3fr]"><section className={panel}><Heading title="Request a consultation"/><label className="mb-3 block text-xs text-neutral-400">For case<select value={activeCase?.cnr || ""} onChange={(event) => setSelectedCase(event.target.value)} className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-sm">{cases.map((item) => <option key={item.cnr} value={item.cnr}>{item.case_number}</option>)}</select></label><textarea rows={3} value={appointmentNote} onChange={(event) => setAppointmentNote(event.target.value)} placeholder="Preferred times or a short note" className="w-full rounded-xl border border-white/10 bg-black/30 p-3 text-sm"/><button disabled={busy} onClick={() => void requestAppointment()} className="mt-3 w-full rounded-xl bg-violet-400 px-4 py-3 text-sm font-semibold text-black">Request online consultation</button><p className="mt-2 text-[11px] text-neutral-500">A request is not confirmed until your advocate schedules or accepts it.</p></section><section className={panel}><Heading title="Appointments"/>{appointments.length ? appointments.map((item) => <div key={item.id} className="mb-3 rounded-xl border border-white/10 p-4"><div className="flex justify-between gap-3"><div><p className="text-sm font-medium">{item.case_cnr ? `Case ${item.case_cnr}` : "Consultation"}</p><p className="mt-1 text-xs text-neutral-400">{item.scheduled_at ? new Date(item.scheduled_at).toLocaleString() : "Time to be confirmed"} · {item.mode}</p><p className="mt-1 text-xs text-violet-200">{item.status.replaceAll("_", " ")}</p>{item.note ? <p className="mt-2 text-xs text-neutral-400">{item.note}</p> : null}</div>{item.status !== "cancelled" && item.status !== "declined" && <div className="flex shrink-0 flex-col gap-2"><button onClick={async () => { const preference = prompt("Tell your advocate the dates/times that work for you:"); if (!preference?.trim()) return; try { await updatePortalAppointment(credential!, item.id, { status: "reschedule_requested", note: preference.trim() }); await refresh(); } catch (error) { toast.error(error instanceof Error ? error.message : "Could not request a change."); } }} className="rounded-lg border border-violet-300/20 px-3 py-2 text-xs text-violet-100 hover:bg-violet-500/10">Reschedule</button><button onClick={async () => { try { await updatePortalAppointment(credential!, item.id, { status: "cancelled" }); await refresh(); } catch (error) { toast.error(error instanceof Error ? error.message : "Could not update request."); } }} className="rounded-lg border border-white/10 px-3 py-2 text-xs hover:bg-white/5">Cancel</button></div>}</div></div>) : <Empty>No appointments or requests yet.</Empty>}</section></div>}
        <p className="mt-5 flex items-center gap-2 text-[11px] text-neutral-500"><ShieldCheck className="h-3.5 w-3.5 text-emerald-300"/>Only cases explicitly shared by your advocate are shown. Your portal access can be revoked by your advocate.</p>
      </>}
      <footer className="mt-10 border-t border-white/5 pt-4 text-[11px] text-neutral-600">TRANA provides legal information and communication tools; your advocate remains responsible for advice, representation, and court filings.</footer>
    </div>
  </main>;
}

function Stat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) { return <div className={panel}><div className="mb-3 text-violet-300 [&_svg]:h-4 [&_svg]:w-4">{icon}</div><p className="text-2xl font-serif">{value}</p><p className="mt-1 text-xs text-neutral-500">{label}</p></div>; }
function Heading({ title }: { title: string }) { return <h2 className="mb-4 flex items-center gap-2 text-lg font-serif"><UserRound className="h-4 w-4 text-violet-300"/>{title}</h2>; }
function Empty({ children }: { children: React.ReactNode }) { return <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-sm text-neutral-500">{children}</p>; }
function CaseList({ cases, onSelect, selected }: { cases: PortalCase[]; onSelect: (cnr: string) => void; selected?: string | undefined }) { return <div className="space-y-2">{cases.map((item) => <button key={item.cnr} onClick={() => onSelect(item.cnr)} className={`w-full rounded-xl border p-3 text-left transition ${selected === item.cnr ? "border-violet-300/30 bg-violet-500/10" : "border-white/5 bg-white/[.02] hover:bg-white/[.05]"}`}><p className="text-xs text-violet-200">{item.formatted_cnr || item.cnr}</p><p className="mt-1 text-sm text-white">{item.case_type} · {item.case_number}</p><p className="mt-1 text-xs text-neutral-500">{item.court_name} · {item.case_status}</p><p className="mt-1 text-[11px] text-neutral-400">Next shared hearing: {item.next_hearing_date || "Not scheduled"}</p></button>)}</div>; }
