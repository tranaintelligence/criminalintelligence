import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Activity, BriefcaseBusiness, Copy, LoaderCircle, Plus, ShieldCheck, Users, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { useTranaCredential } from "@/lib/trana-auth";
import { acceptChamberInvite, allocateChamberCase, getChamber, getChamberActivity, getChamberCases, getChamberMembers, getCaseAllocations, inviteChamberMember, updateChamberMember, type ChamberCase, type ChamberMember, type ChamberRole } from "@/lib/lawyer-workspace";

export const Route = createFileRoute("/_authenticated/lawyer/chamber")({ component: ChamberManagementPage });
const ROLES: ChamberRole[] = ["Associate Advocate", "Junior Advocate", "Intern", "Administrative Staff"];
const card = "rounded-xl border border-white/10 bg-[#14151b]/85 p-5 shadow-lg backdrop-blur";
const field = "w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-400/70";

function ChamberManagementPage() {
  const { credential, user } = useTranaCredential();
  const [chamber, setChamber] = useState<{ name: string; role: ChamberRole } | null>(null);
  const [members, setMembers] = useState<ChamberMember[]>([]);
  const [cases, setCases] = useState<ChamberCase[]>([]);
  const [allocations, setAllocations] = useState<Array<{ case_owner_email: string; case_cnr: string; assignee_email: string }>>([]);
  const [activity, setActivity] = useState<Array<{ actor_email: string; summary: string; created_at: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [invite, setInvite] = useState({ email: "", full_name: "", designation: "Associate Advocate", role: "Associate Advocate" as ChamberRole });
  const [caseKey, setCaseKey] = useState("");
  const [assignee, setAssignee] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const manager = chamber?.role === "Senior Advocate";

  async function load() {
    if (!credential) { setLoading(false); return; }
    setLoading(true);
    try {
      const [ch, team, matters, allocationRows, events] = await Promise.all([getChamber(credential), getChamberMembers(credential), getChamberCases(credential), getCaseAllocations(credential), getChamberActivity(credential)]);
      setChamber(ch); setMembers(team); setCases(matters); setAllocations(allocationRows); setActivity(events);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Chamber could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, [credential]);
  useEffect(() => {
    if (!credential) return;
    const url = new URL(window.location.href);
    const token = url.searchParams.get("invite");
    if (!token) return;
    url.searchParams.delete("invite");
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    void acceptChamberInvite(credential, token).then(() => { toast.success("Chamber invitation accepted."); return load(); }).catch((error) => toast.error(error instanceof Error ? error.message : "Invitation could not be accepted."));
  }, [credential]);
  const selectedCase = cases.find((item) => `${item.case_owner_email}|${item.cnr}` === caseKey);
  const activeMembers = members.filter((item) => item.status === "active");
  const chamberOwner = members.find((member) => member.email.toLowerCase() === chamber?.owner_email?.toLowerCase());
  const storedChamberName = chamber?.name?.trim() || "";
  const storedOwnerName = chamberOwner?.full_name?.trim() || "";
  const chamberNameSuffix = /'s Chamber$/i;
  const nameFromChamber = storedChamberName.replace(chamberNameSuffix, "").trim();
  const ownerEmailName = chamber?.owner_email?.split("@")[0]?.replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) || "";
  const currentUserOwnsChamber = user?.email?.toLowerCase() === chamber?.owner_email?.toLowerCase();
  const chamberOwnerName = [storedOwnerName, currentUserOwnsChamber ? user?.name?.trim() : "", nameFromChamber, ownerEmailName]
    .find((name) => name && !name.includes("@") && name !== storedChamberName);
  const chamberDisplayName = chamberOwnerName ? `${chamberOwnerName}'s Chamber` : "Your Chamber";
  const allocSet = useMemo(() => new Set(allocations.map((item) => `${item.case_owner_email}|${item.case_cnr}|${item.assignee_email.toLowerCase()}`)), [allocations]);

  async function submitInvite(event: React.FormEvent) {
    event.preventDefault(); if (!credential || !manager) return;
    setBusy(true);
    try {
      const result = await inviteChamberMember(credential, invite);
      const url = `${window.location.origin}/lawyer/chamber?invite=${encodeURIComponent(result.token)}`;
      setInviteLink(url); await navigator.clipboard?.writeText(url).catch(() => undefined);
      setInvite({ email: "", full_name: "", designation: "Associate Advocate", role: "Associate Advocate" });
      toast.success("Invite link created. Email delivery is not configured; share the copied link directly."); await load();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Invite could not be created."); }
    finally { setBusy(false); }
  }
  async function assignCase(event: React.FormEvent) {
    event.preventDefault(); if (!credential || !selectedCase || !assignee) return;
    setBusy(true);
    try { await allocateChamberCase(credential, { case_owner_email: selectedCase.case_owner_email, case_cnr: selectedCase.cnr, assignee_email: assignee }); toast.success("Case allocation saved."); await load(); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Allocation failed."); }
    finally { setBusy(false); }
  }
  async function setMemberStatus(member: ChamberMember, status: "active" | "inactive") {
    if (!credential) return;
    try { await updateChamberMember(credential, member.id, { status }); toast.success(`Member ${status === "active" ? "restored" : "deactivated"}.`); await load(); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Member update failed."); }
  }
  async function setMemberRole(member: ChamberMember, role: ChamberRole) { if (!credential) return; try { await updateChamberMember(credential, member.id, { role }); toast.success("Member role updated."); await load(); } catch (error) { toast.error(error instanceof Error ? error.message : "Member role could not be updated."); } }

  if (loading) return <div className="flex min-h-64 items-center justify-center text-neutral-400"><LoaderCircle className="mr-2 h-5 w-5 animate-spin" />Loading chamber…</div>;
  return <div className="mx-auto max-w-6xl space-y-6 text-white">
    <header className="border-b border-white/10 pb-5"><p className="mb-2 text-xs uppercase tracking-[.22em] text-violet-300">Advocate Workspace · Private team tools</p><h1 className="font-display text-3xl md:text-4xl">Chamber Management</h1><p className="mt-2 max-w-3xl text-sm text-neutral-400">Manage authorised members and allocate existing Case Tracker matters. Access is limited to active chamber members.</p></header>
    <section className={`${card} flex flex-wrap items-center justify-between gap-4`}><div><p className="text-xs uppercase tracking-widest text-neutral-500">Your chamber</p><h2 className="mt-1 text-xl">{chamberDisplayName}</h2></div><span className="rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-200"><ShieldCheck className="mr-1 inline h-3.5 w-3.5" />{chamber?.role}</span></section>
    <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
      <section className={card}><div className="mb-4 flex items-center gap-2"><Users className="h-5 w-5 text-violet-300"/><h2 className="text-lg">Team members</h2></div><div className="space-y-2">{members.map((member) => <div key={member.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/5 bg-black/20 p-3"><div className="min-w-0"><p className="truncate text-sm font-medium">{member.full_name} <span className="ml-1 text-xs text-neutral-500">{member.designation}</span></p><p className="truncate text-xs text-neutral-400">{member.email}</p></div><div className="flex items-center gap-2"><span className={`rounded-full px-2 py-1 text-[10px] ${member.status === "active" ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-300/10 text-amber-200"}`}>{member.status} · {member.role}</span>{manager && member.email.toLowerCase() !== user?.email?.toLowerCase() && member.status !== "invited" && <select aria-label={`Role for ${member.full_name}`} value={member.role} onChange={(event) => setMemberRole(member, event.target.value as ChamberRole)} className="rounded border border-white/10 bg-[#101116] px-2 py-1 text-[11px] text-white">{ROLES.map((role) => <option key={role}>{role}</option>)}</select>}{manager && member.email.toLowerCase() !== user?.email?.toLowerCase() && member.status !== "invited" && <button onClick={() => setMemberStatus(member, member.status === "active" ? "inactive" : "active")} className="rounded border border-white/10 px-2 py-1 text-xs text-neutral-300 hover:border-violet-300">{member.status === "active" ? "Deactivate" : "Restore"}</button>}</div></div>)}</div>
        {manager && <form onSubmit={submitInvite} className="mt-5 grid gap-2 border-t border-white/10 pt-5 sm:grid-cols-2"><div className="sm:col-span-2 flex items-center gap-2 text-sm"><UserPlus className="h-4 w-4 text-violet-300"/>Invite a chamber member</div><input className={field} required type="text" value={invite.full_name} onChange={(e) => setInvite({ ...invite, full_name: e.target.value })} placeholder="Full name"/><input className={field} required type="email" value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="Email address"/><input className={field} value={invite.designation} onChange={(e) => setInvite({ ...invite, designation: e.target.value })} placeholder="Designation"/><select className={field} value={invite.role} onChange={(e) => setInvite({ ...invite, role: e.target.value as ChamberRole })}>{ROLES.map((role) => <option key={role}>{role}</option>)}</select><button disabled={busy} className="flex items-center justify-center gap-2 rounded-lg bg-violet-300 px-4 py-2.5 text-sm font-semibold text-black disabled:opacity-50 sm:col-span-2"><Plus className="h-4 w-4"/>Create invite link</button>{inviteLink && <button type="button" onClick={() => navigator.clipboard?.writeText(inviteLink).then(() => toast.success("Invite link copied."))} className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs sm:col-span-2"><Copy className="h-3.5 w-3.5"/>Copy invite link</button>}</form>}
        {!manager && <p className="mt-4 text-xs text-neutral-500">Only the Senior Advocate can invite, change access, or allocate matters.</p>}
      </section>
      <section className={card}><div className="mb-4 flex items-center gap-2"><BriefcaseBusiness className="h-5 w-5 text-amber-200"/><h2 className="text-lg">Case allocations</h2></div>{manager ? <form onSubmit={assignCase} className="space-y-3"><select required className={field} value={caseKey} onChange={(e) => setCaseKey(e.target.value)}><option value="">Select an existing Case Tracker matter</option>{cases.map((item) => <option key={`${item.case_owner_email}|${item.cnr}`} value={`${item.case_owner_email}|${item.cnr}`}>{item.title} · {item.formatted_cnr}</option>)}</select><select required className={field} value={assignee} onChange={(e) => setAssignee(e.target.value)}><option value="">Assign to active team member</option>{activeMembers.map((item) => <option key={item.id} value={item.email}>{item.full_name} · {item.role}</option>)}</select><button disabled={busy || !selectedCase || !assignee || (selectedCase ? allocSet.has(`${selectedCase.case_owner_email}|${selectedCase.cnr}|${assignee.toLowerCase()}`) : false)} className="w-full rounded-lg border border-violet-300/30 bg-violet-400/10 px-4 py-2.5 text-sm text-violet-100 disabled:opacity-40">Allocate selected case</button></form> : <p className="text-sm text-neutral-400">Case assignments are restricted to the Senior Advocate.</p>}<div className="mt-4 space-y-2">{allocations.map((item) => <div key={`${item.case_cnr}${item.assignee_email}`} className="rounded-lg border border-white/5 bg-black/20 px-3 py-2 text-xs"><div className="text-neutral-200">{cases.find((matter) => matter.cnr === item.case_cnr)?.title || item.case_cnr}</div><div className="mt-1 text-neutral-500">Assigned to {item.assignee_email}</div></div>)}{allocations.length === 0 && <p className="text-xs text-neutral-500">No chamber allocations yet.</p>}</div></section>
    </div>
    <section className={card}><div className="mb-4 flex items-center gap-2"><Activity className="h-5 w-5 text-cyan-200"/><h2 className="text-lg">Recent chamber activity</h2></div>{activity.length ? <div className="grid gap-2 sm:grid-cols-2">{activity.map((event, index) => <div key={`${event.created_at}-${index}`} className="rounded-lg border border-white/5 bg-black/20 p-3"><p className="text-sm text-neutral-200">{event.summary}</p><p className="mt-1 text-[11px] text-neutral-500">{event.actor_email} · {new Date(event.created_at).toLocaleString()}</p></div>)}</div> : <p className="text-sm text-neutral-500">No chamber activity has been recorded yet.</p>}</section>
    <p className="text-xs text-neutral-500">Invite links expire and are tied to the invited email. TRANA does not send chamber invitations by email yet. Use only member accounts that have already authenticated with TRANA.</p>
  </div>;
}
