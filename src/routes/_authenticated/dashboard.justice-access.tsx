import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, FilePlus2, HeartHandshake, Scale, ShieldCheck, Siren } from "lucide-react";
import { LegalAidSection } from "@/components/justice-access/LegalAidSection";
import { ReportIncidentSection } from "@/components/justice-access/ReportIncidentSection";
import { KnowYourRightsSection } from "@/components/justice-access/KnowYourRightsSection";
import { VictimSupportSection } from "@/components/justice-access/VictimSupportSection";
import { TranaSOSSection } from "@/components/justice-access/TranaSOSSection";

export const Route = createFileRoute("/_authenticated/dashboard/justice-access")({
  head: () => ({ meta: [{ title: "Justice Access — Citizens Dashboard — TRANA" }, { name: "description", content: "Find legal aid, understand your rights, prepare an incident report, and access emergency options." }] }),
  component: JusticeAccessPage,
});

const sections = [
  { id: "aid", label: "Legal Aid & Assistance", short: "Legal Aid", icon: Scale },
  { id: "incident", label: "Report an Incident", short: "Report", icon: FilePlus2 },
  { id: "rights", label: "Know Your Rights", short: "Rights", icon: ShieldCheck },
  { id: "victim", label: "Victim Support", short: "Support", icon: HeartHandshake },
  { id: "sos", label: "TRANA SOS", short: "SOS", icon: Siren },
] as const;

function JusticeAccessPage() {
  const [active, setActive] = useState<(typeof sections)[number]["id"]>("aid");
  const [legalAidState, setLegalAidState] = useState("");
  const [legalAidDistrict, setLegalAidDistrict] = useState("");
  return <div className={`mx-auto max-w-6xl space-y-6 ${active === "sos" ? "pb-10" : "pb-24"}`}>
    <Link to="/dashboard" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs text-neutral-300 transition hover:border-emerald-300/30 hover:text-white"><ArrowLeft className="h-4 w-4" />Citizens Dashboard</Link>

    <header className="relative overflow-hidden rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-[#10251f] via-[#11141b] to-[#171126] p-5 sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="relative max-w-3xl"><span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-200"><Scale className="h-3.5 w-3.5" />Citizens · Justice Access</span><h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">Legal help, rights and support.</h1><p className="mt-3 text-sm leading-7 text-neutral-300">Choose a starting point. Use official services for urgent or formal action; TRANA can help you understand options and prepare, but it does not submit reports or dispatch emergency assistance.</p></div>
    </header>

    <section aria-label="Justice Access sections" className="apple-glass-card p-2 sm:p-3">
      <div role="tablist" aria-label="Justice Access" className="flex gap-2 overflow-x-auto pb-1" onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const currentIndex = sections.findIndex((section) => section.id === active);
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = sections[(currentIndex + direction + sections.length) % sections.length];
        setActive(next.id);
        document.getElementById(`justice-tab-${next.id}`)?.focus();
      }}>
        {sections.map(({ id, label, short, icon: Icon }) => <button key={id} id={`justice-tab-${id}`} type="button" role="tab" tabIndex={active === id ? 0 : -1} aria-selected={active === id} aria-controls={`justice-panel-${id}`} onClick={() => setActive(id)} className={`flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition sm:px-4 sm:text-sm ${active === id ? "border-emerald-300/30 bg-emerald-300/10 text-white shadow-[0_8px_24px_rgba(16,185,129,0.08)]" : "border-transparent bg-transparent text-neutral-400 hover:border-white/10 hover:bg-white/[0.035] hover:text-neutral-100"}`}><Icon className={`h-4 w-4 ${id === "sos" ? "text-rose-200" : ""}`} /><span className="sm:hidden">{short}</span><span className="hidden sm:inline">{label}</span></button>)}
      </div>
    </section>

    <main id={`justice-panel-${active}`} role="tabpanel" aria-labelledby={`justice-tab-${active}`} className="min-w-0">
      {active === "aid" && <LegalAidSection state={legalAidState} onStateChange={setLegalAidState} district={legalAidDistrict} onDistrictChange={setLegalAidDistrict} />}
      {active === "incident" && <ReportIncidentSection />}
      {active === "rights" && <KnowYourRightsSection />}
      {active === "victim" && <VictimSupportSection />}
      {active === "sos" && <TranaSOSSection />}
    </main>

    {active !== "sos" && <button type="button" onClick={() => setActive("sos")} className="fixed bottom-4 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full border border-rose-300/30 bg-[#2b1017]/95 px-4 text-xs font-semibold text-rose-100 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:border-rose-200/50 hover:bg-[#3a131e] sm:bottom-6 sm:right-6"><AlertTriangle className="h-4 w-4" />SOS <span className="hidden sm:inline">· Emergency options</span></button>}
    <p className="text-center text-[11px] leading-5 text-neutral-500">Justice Access provides information and links to public services. It does not determine legal outcomes, provide emergency dispatch, or create a lawyer-client relationship. In an emergency call 112.</p>
  </div>;
}
