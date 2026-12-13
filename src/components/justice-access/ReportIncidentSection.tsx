import { useState, type FormEvent } from "react";
import { AlertTriangle, ArrowUpRight, Check, Copy, Download, ExternalLink, FileText, Phone, ShieldAlert } from "lucide-react";
import { INCIDENT_CATEGORIES, INDIAN_STATES_AND_UTS, OFFICIAL_JUSTICE_LINKS } from "@/lib/justice-access-content";

type IncidentCategory = typeof INCIDENT_CATEGORIES[number];

function getIncidentRoutes(category: IncidentCategory, cyberFinancial: boolean) {
  const routes = [{ label: "Government of India · State Police Citizen Portals", detail: "Choose your State/UT on the official Ministry of Home Affairs directory. e-FIR and online complaint availability varies by State and incident type.", href: OFFICIAL_JUSTICE_LINKS.digitalPolice, icon: "police" }];
  if (category === "Cybercrime") {
    routes.unshift({ label: "National Cyber Crime Reporting Portal", detail: "Official portal for cybercrime complaints. TRANA does not send this draft to the portal.", href: OFFICIAL_JUSTICE_LINKS.cyberCrime, icon: "cyber" });
    if (cyberFinancial) routes.unshift({ label: "Cyber financial fraud helpline · 1930", detail: "If money was lost to a cyber financial fraud, report it promptly using the official helpline or portal.", href: "tel:1930", icon: "phone" });
  }
  if (category === "Domestic violence" || category === "Sexual harassment") {
    routes.push({ label: "Women’s helpline · 181", detail: "National Cyber Crime Reporting Portal lists 181 as the women’s helpline; local coverage and service may vary.", href: "tel:181", icon: "phone" });
  }
  return routes;
}

export function ReportIncidentSection() {
  const [category, setCategory] = useState<IncidentCategory | "">("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [incidentTime, setIncidentTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [persons, setPersons] = useState("");
  const [danger, setDanger] = useState("not-sure");
  const [urgent, setUrgent] = useState(false);
  const [cyberFinancial, setCyberFinancial] = useState(false);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function makeDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!category || !state || !description.trim()) return;
    const lines = [
      "INCIDENT SUMMARY AND COMPLAINT DRAFT — REVIEW BEFORE USE",
      "This is a draft prepared on this device. It has not been submitted to, or received by, any police service.",
      "",
      `Incident type: ${category}`,
      `State / UT: ${state}`,
      `District: ${district.trim() || "Not provided"}`,
      `Date: ${incidentDate || "Not provided / approximate date to be added"}`,
      `Approximate time: ${incidentTime || "Not provided / approximate time to be added"}`,
      `Location or place: ${location.trim() || "Not provided"}`,
      `People involved (optional): ${persons.trim() || "Not provided"}`,
      `Immediate danger: ${danger === "yes" ? "Yes" : danger === "no" ? "No" : "Not sure"}`,
      `Urgent assistance requested: ${urgent ? "Yes" : "No"}`,
      "",
      "Description in the user's words:",
      description.trim(),
      "",
      "Request: Please receive this information, explain the applicable reporting process, and take steps according to law. Please provide an acknowledgement or reference if one is issued.",
    ];
    setDraft(lines.join("\n"));
    setStatus("Draft created on this device. Review and edit it below; nothing has been sent.");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Draft copied to this device’s clipboard. It has not been sent.");
    } catch {
      setStatus("Copy is unavailable in this browser. Select the draft text and copy it manually.");
    }
  }

  function downloadDraft() {
    const blob = new Blob([draft], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "trana-incident-draft.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setStatus("Draft downloaded to this device. It has not been sent.");
  }

  const fieldClass = "min-h-11 w-full rounded-xl border border-white/10 bg-[#101116] px-3 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/50 focus:outline-none focus:ring-2 focus:ring-sky-300/10";
  const routeList = category ? getIncidentRoutes(category, cyberFinancial) : [];

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="rounded-2xl border border-rose-300/20 bg-rose-950/20 p-4 sm:p-5">
        <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-300/25 bg-rose-300/10 text-rose-200"><AlertTriangle className="h-5 w-5" /></span><div><h2 className="font-semibold text-white">Are you in immediate danger?</h2><p className="mt-1 text-sm leading-6 text-neutral-300">Move to a safer place if you can. Call <a className="font-semibold text-white underline underline-offset-4" href="tel:112">112</a> for emergency response. This form is not monitored and does not alert police.</p></div></div>
      </section>

      <section className="apple-glass-card space-y-5 p-5 sm:p-7">
        <div className="flex items-start gap-3"><span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><FileText className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Guided reporting preparation</p><h2 className="mt-1 text-xl font-semibold text-white">Tell the story in your own words</h2><p className="mt-2 text-sm leading-6 text-neutral-300">Share only what you want to include. Names are optional. Your entries stay in this page’s temporary memory; they are not uploaded or saved by TRANA.</p></div></div>

        <form onSubmit={makeDraft} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs text-neutral-300"><span>What kind of incident?</span><select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value as IncidentCategory | "")} required><option value="">Choose an incident type</option>{INCIDENT_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="space-y-1.5 text-xs text-neutral-300"><span>State or Union Territory</span><select className={fieldClass} value={state} onChange={(event) => setState(event.target.value)} required><option value="">Choose a State/UT</option>{INDIAN_STATES_AND_UTS.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="space-y-1.5 text-xs text-neutral-300"><span>District (optional)</span><input className={fieldClass} value={district} onChange={(event) => setDistrict(event.target.value)} maxLength={80} placeholder="District name" /></label>
            <label className="space-y-1.5 text-xs text-neutral-300"><span>Location or place (optional)</span><input className={fieldClass} value={location} onChange={(event) => setLocation(event.target.value)} maxLength={160} placeholder="A landmark or area is enough" /></label>
            <label className="space-y-1.5 text-xs text-neutral-300"><span>Date (approximate is okay)</span><input className={fieldClass} type="date" value={incidentDate} onChange={(event) => setIncidentDate(event.target.value)} /></label>
            <label className="space-y-1.5 text-xs text-neutral-300"><span>Approximate time (optional)</span><input className={fieldClass} type="time" value={incidentTime} onChange={(event) => setIncidentTime(event.target.value)} /></label>
          </div>

          {category === "Cybercrime" && <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-sky-300/15 bg-sky-300/[0.05] p-3 text-sm leading-5 text-neutral-200"><input className="mt-0.5 h-4 w-4 shrink-0 accent-sky-300" type="checkbox" checked={cyberFinancial} onChange={(event) => setCyberFinancial(event.target.checked)} /><span>Money was lost through a cyber financial fraud (1930 may be the urgent reporting route).</span></label>}

          <label className="block space-y-1.5 text-xs text-neutral-300"><span>What happened? Use simple words; include only details you want in your draft.</span><textarea className={`${fieldClass} min-h-32 resize-y`} value={description} onChange={(event) => setDescription(event.target.value)} maxLength={6000} required placeholder="Describe what happened, in order, as best you can. You can keep names out of this draft." /><span className="block text-right text-[10px] text-neutral-500">{description.length}/6000</span></label>
          <label className="block space-y-1.5 text-xs text-neutral-300"><span>Relevant people involved (optional)</span><input className={fieldClass} value={persons} onChange={(event) => setPersons(event.target.value)} maxLength={300} placeholder="You can use roles instead of names" /></label>
          <fieldset className="space-y-2"><legend className="text-xs text-neutral-300">Is there immediate danger right now?</legend><div className="flex flex-wrap gap-2">{[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }, { value: "not-sure", label: "Not sure" }].map((choice) => <label key={choice.value} className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-3 text-xs ${danger === choice.value ? "border-amber-300/35 bg-amber-300/10 text-amber-100" : "border-white/10 bg-white/[0.03] text-neutral-300"}`}><input className="accent-amber-300" type="radio" name="incident-danger" value={choice.value} checked={danger === choice.value} onChange={() => setDanger(choice.value)} />{choice.label}</label>)}</div></fieldset>
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-rose-300/15 bg-rose-300/[0.04] p-3 text-sm text-neutral-200"><input className="mt-0.5 h-4 w-4 shrink-0 accent-rose-300" type="checkbox" checked={urgent} onChange={(event) => setUrgent(event.target.checked)} /><span>I need urgent assistance.</span></label>
          <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-sky-100 sm:w-auto">Prepare a draft for review <ArrowUpRight className="h-4 w-4" /></button>
        </form>
      </section>

      {category && <section className="apple-glass-card space-y-4 p-5 sm:p-6">
        <div><p className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Official reporting routes</p><h2 className="mt-1 text-xl font-semibold text-white">Choose where to go next</h2><p className="mt-2 text-sm leading-6 text-neutral-300">TRANA cannot determine whether the facts legally require an FIR or another process. State services vary. These links open official services in a new tab; nothing in your draft is sent with them.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{routeList.map((route) => <a key={route.label} href={route.href} target={route.href.startsWith("tel:") ? undefined : "_blank"} rel={route.href.startsWith("tel:") ? undefined : "noopener noreferrer"} className="rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-sky-300/30 hover:bg-sky-300/[0.04]"><span className="flex items-center justify-between gap-2 text-sm font-semibold text-white">{route.label}{route.icon === "phone" ? <Phone className="h-4 w-4 text-emerald-200" /> : <ExternalLink className="h-4 w-4 shrink-0 text-sky-200" />}</span><span className="mt-2 block text-xs leading-5 text-neutral-400">{route.detail}</span></a>)}</div>
        <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-xl border border-white/10 bg-black/20 p-3"><b className="text-xs text-white">FIR</b><p className="mt-1 text-xs leading-5 text-neutral-400">BNSS section 173 covers information relating to cognizable offences. Police determine the applicable procedure; an online draft is not an FIR.</p></div><div className="rounded-xl border border-white/10 bg-black/20 p-3"><b className="text-xs text-white">Police complaint</b><p className="mt-1 text-xs leading-5 text-neutral-400">A complaint is information given to police; it does not by itself prove that an FIR was registered.</p></div><div className="rounded-xl border border-white/10 bg-black/20 p-3"><b className="text-xs text-white">NCR / non-cognizable information</b><p className="mt-1 text-xs leading-5 text-neutral-400">BNSS section 174 addresses non-cognizable information. It is not the same as an FIR; ask the police or a lawyer what record was made.</p></div></div>
        <a href={OFFICIAL_JUSTICE_LINKS.bnss} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 text-xs text-sky-200 hover:text-white">Read BNSS sections 173–174 (official text) <ExternalLink className="h-3.5 w-3.5" /></a>
      </section>}

      {draft && <section className="apple-glass-card space-y-4 border border-emerald-300/20 p-5 sm:p-6">
        <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><FileText className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Review and edit</p><h2 className="mt-1 text-xl font-semibold text-white">Your incident summary and complaint draft</h2><p className="mt-1 text-sm text-neutral-400">Read every line. Edit anything that is inaccurate or that you do not want to share.</p></div></div>
        <textarea aria-label="Editable incident summary and complaint draft" className={`${fieldClass} min-h-72 resize-y font-mono text-xs leading-6`} value={draft} onChange={(event) => setDraft(event.target.value)} />
        <div className="flex flex-wrap gap-2"><button type="button" onClick={() => void copyDraft()} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-xs text-white transition hover:bg-white/[0.08]"><Copy className="h-4 w-4" />Copy draft</button><button type="button" onClick={downloadDraft} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-xs text-white transition hover:bg-white/[0.08]"><Download className="h-4 w-4" />Download to this device</button></div>
        <p role="status" aria-live="polite" className="text-xs text-emerald-200">{status}</p>
        <div className="rounded-xl border border-amber-300/15 bg-amber-300/[0.05] p-4 text-xs leading-5 text-neutral-300"><b className="text-amber-100">Important:</b> This document is only a user-reviewed draft. It is not submitted to police, is not an FIR/NCR, and does not create a police acknowledgement or case number. To report, use an official route and follow that authority’s process.</div>
      </section>}

      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-xs leading-5 text-neutral-400"><ShieldAlert className="mr-2 inline h-4 w-4 text-sky-200" />The draft is temporary page state. Copying, downloading, opening a call, or visiting an external portal is initiated by you. TRANA does not submit reports, contact police, or confirm that anyone received or acted on information.</section>
    </div>
  );
}
