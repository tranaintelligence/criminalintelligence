import { ExternalLink, FileText, MapPin, Phone, ShieldCheck } from "lucide-react";
import { INDIAN_STATES_AND_UTS, OFFICIAL_JUSTICE_LINKS } from "@/lib/justice-access-content";

const eligibility = [
  "Women and children",
  "Members of Scheduled Castes or Scheduled Tribes",
  "Victims of human trafficking or begar",
  "Persons with mental illness or disability",
  "Industrial workmen",
  "People in custody",
  "People affected by mass disaster, ethnic violence, caste atrocity, flood, drought, earthquake, or industrial disaster",
  "People who meet the income ceiling set by the relevant government for their case and forum",
];

interface LegalAidSectionProps {
  state: string;
  onStateChange: (value: string) => void;
  district: string;
  onDistrictChange: (value: string) => void;
}

export function LegalAidSection({ state, onStateChange, district, onDistrictChange }: LegalAidSectionProps) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="grid gap-4 md:grid-cols-2">
        <article className="apple-glass-card group flex flex-col justify-between gap-5 border border-emerald-300/20 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:shadow-[0_18px_44px_rgba(16,185,129,0.12)] sm:p-6">
          <div>
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><Phone className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">National Legal Services Authority</p><h2 className="mt-1 text-xl font-semibold text-white">Call the legal aid helpline</h2></div></div>
            <p className="mt-4 text-sm leading-6 text-neutral-300">NALSA lists <strong className="text-white">15100</strong> as its toll-free helpline for people seeking legal assistance and guidance.</p>
          </div>
          <a href="tel:15100" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-emerald-100">Call 15100 <ExternalLink className="h-4 w-4" /></a>
        </article>

        <article className="apple-glass-card flex flex-col justify-between gap-5 border border-purple-300/15 p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-400/10 text-purple-200"><MapPin className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Local legal services authority</p><h2 className="mt-1 text-xl font-semibold text-white">Find your DLSA or apply</h2></div></div>
            <p className="mt-4 text-sm leading-6 text-neutral-300">NALSA’s official directory links to State Legal Services Authorities. DLSAs are generally based at district court headquarters; the appropriate authority depends on your location and matter.</p>
          </div>
          <a href={OFFICIAL_JUSTICE_LINKS.lsms} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-purple-100 transition hover:bg-purple-400/20">Open official legal aid services <ExternalLink className="h-4 w-4" /></a>
        </article>
      </section>

      <section className="apple-glass-card space-y-4 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><MapPin className="h-5 w-5" /></span>
          <div className="min-w-0"><p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Local lookup</p><h2 className="mt-1 text-xl font-semibold text-white">Narrow down the right authority</h2><p className="mt-2 text-sm leading-6 text-neutral-300">Choose your State or Union Territory and add a district name. Use NALSA’s official directory to open the relevant State Legal Services Authority and confirm current DLSA contact details. This page does not guess or store a local office address.</p></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label className="space-y-1.5 text-xs text-neutral-300"><span>State or Union Territory</span><select value={state} onChange={(event) => onStateChange(event.target.value)} className="min-h-11 w-full rounded-xl border border-white/10 bg-[#101116] px-3 text-sm text-white focus:border-sky-300/50 focus:outline-none"><option value="">Select a State/UT</option>{INDIAN_STATES_AND_UTS.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label className="space-y-1.5 text-xs text-neutral-300"><span>District (optional)</span><input value={district} onChange={(event) => onDistrictChange(event.target.value)} maxLength={80} placeholder="Enter district name" className="min-h-11 w-full rounded-xl border border-white/10 bg-[#101116] px-3 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/50 focus:outline-none" /></label>
          <a href={OFFICIAL_JUSTICE_LINKS.nalsa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-sky-300/25 bg-sky-300/10 px-4 text-xs font-semibold text-sky-100 transition hover:bg-sky-300/15">Open NALSA directory <ExternalLink className="h-3.5 w-3.5" /></a>
        </div>
        {state && <p className="rounded-xl border border-sky-300/15 bg-sky-300/[0.05] p-3 text-xs leading-5 text-neutral-300">Look for the <strong className="text-white">{state}</strong>{district.trim() ? ` / ${district.trim()}` : ""} entry in the official directory. Confirm district jurisdiction and current contact details directly with the Legal Services Authority.</p>}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="apple-glass-card space-y-5 p-5 sm:p-7">
          <div className="flex items-start gap-3"><span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Legal Services Authorities Act, 1987 · Section 12</p><h2 className="mt-1 text-xl font-semibold text-white">Who may qualify for free legal services?</h2><p className="mt-2 text-sm leading-6 text-neutral-300">Section 12 lists common categories. Some eligibility also depends on the applicable income ceiling and other statutory requirements.</p></div></div>
          <ul className="grid gap-2 sm:grid-cols-2">{eligibility.map((item) => <li key={item} className="flex gap-2.5 rounded-xl border border-white/10 bg-black/20 p-3 text-sm leading-5 text-neutral-200"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}</ul>
          <p className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.05] p-3 text-xs leading-5 text-neutral-300">The competent Legal Services Authority reviews the application and decides eligibility and the assistance available. TRANA does not approve or assess applications.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2"><a href={OFFICIAL_JUSTICE_LINKS.legalServicesAct} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-xs text-emerald-200 hover:text-white">Read Section 12 (official Act) <ExternalLink className="h-3.5 w-3.5" /></a><a href={OFFICIAL_JUSTICE_LINKS.nalsaFaq} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-xs text-emerald-200 hover:text-white">Read NALSA eligibility guidance <ExternalLink className="h-3.5 w-3.5" /></a></div>
        </article>

        <article className="apple-glass-card space-y-5 p-5 sm:p-7">
          <div className="flex items-start gap-3"><span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-200"><FileText className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-amber-200">Prepare before you contact them</p><h2 className="mt-1 text-xl font-semibold text-white">Make the first conversation easier</h2></div></div>
          <ol className="space-y-3 text-sm leading-6 text-neutral-300"><li><b className="text-white">1. Explain the issue briefly.</b> Say what happened, where, and when.</li><li><b className="text-white">2. Share deadlines.</b> Mention any hearing date, notice, arrest, or response deadline first.</li><li><b className="text-white">3. Keep useful papers together.</b> Bring notices, orders, case numbers, identity details, and any eligibility documents you have.</li><li><b className="text-white">4. Ask what happens next.</b> Request an application reference number and how to follow up.</li></ol>
          <div className="rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-4 text-xs leading-5 text-neutral-300"><b className="text-amber-100">Privacy tip:</b> Share sensitive documents only through the official legal services channel you choose. TRANA does not submit an application on your behalf.</div>
        </article>
      </section>

      <section className="apple-glass-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><FileText className="h-4 w-4" /></span><div><h2 className="font-display text-lg font-semibold text-white">Need help understanding a document?</h2><p className="mt-1 text-sm text-neutral-400">Use TRANA’s existing citizen first-aid tools, then contact a qualified legal services provider for advice.</p></div></div>
        <div className="flex flex-col gap-2 sm:flex-row"><a href="/dashboard/chat" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white transition hover:border-emerald-300/30 hover:bg-white/[0.04]">Legal First Aid <ExternalLink className="h-4 w-4" /></a><a href="/dashboard/analyse" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-neutral-200">Complaint Analyser <ExternalLink className="h-4 w-4" /></a></div>
      </section>
    </div>
  );
}
