import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import { KnowYourRightsSection } from "@/components/justice-access/KnowYourRightsSection";
import { OFFICIAL_JUSTICE_LINKS } from "@/lib/justice-access-content";

export const Route = createFileRoute("/_authenticated/dashboard/police-rights")({
  head: () => ({ meta: [{ title: "Police Rights Assistant — Citizens Dashboard — TRANA" }, { name: "description", content: "Understand common police interactions, rights, and practical next steps in India." }] }),
  component: PoliceRightsPage,
});

function PoliceRightsPage() {
  return <div className="mx-auto max-w-6xl space-y-6 pb-10">
    <Link to="/dashboard" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs text-neutral-300 transition hover:border-sky-300/30 hover:text-white"><ArrowLeft className="h-4 w-4" />Citizens Dashboard</Link>
    <header className="relative isolate overflow-hidden rounded-3xl border border-sky-300/20 bg-gradient-to-br from-[#0d1d2a] via-[#11141b] to-[#171126] p-5 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 -z-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-sky-100"><ShieldCheck className="h-3.5 w-3.5" />Citizens · Know your rights</span>
      <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">Police Rights Assistant</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-300">Understand common situations involving police, what the law generally says, and practical steps you can consider. Select a scenario below. For urgent danger, call 112.</p>
      <a href={OFFICIAL_JUSTICE_LINKS.bnss} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs text-sky-200 hover:text-white">Read the BNSS (official India Code text) <ExternalLink className="h-3.5 w-3.5" /></a>
    </header>
    <KnowYourRightsSection />
    <p className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-center text-[11px] leading-5 text-neutral-500">This assistant offers general legal information, not a decision about your situation or a substitute for legal advice. Contact NALSA at 15100 for legal aid or a qualified lawyer for advice.</p>
  </div>;
}
