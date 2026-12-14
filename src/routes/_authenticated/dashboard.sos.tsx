import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { TranaSOSSection } from "@/components/justice-access/TranaSOSSection";

export const Route = createFileRoute("/_authenticated/dashboard/sos")({
  head: () => ({ meta: [{ title: "TRANA SOS — Citizens Dashboard — TRANA" }, { name: "description", content: "Open emergency call and user-controlled silent assistance options." }] }),
  component: TranaSOSPage,
});

function TranaSOSPage() {
  return <div className="mx-auto max-w-6xl space-y-6 pb-10">
    <Link to="/dashboard" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs text-neutral-300 transition hover:border-rose-300/30 hover:text-white"><ArrowLeft className="h-4 w-4" />Citizens Dashboard</Link>
    <header className="relative isolate overflow-hidden rounded-3xl border border-rose-300/20 bg-gradient-to-br from-[#271019] via-[#15131a] to-[#11141b] p-5 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 -z-10 h-72 w-72 rounded-full bg-rose-400/10 blur-3xl" />
      <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-300/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-rose-100"><AlertTriangle className="h-3.5 w-3.5" />Citizens · Emergency options</span>
      <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">TRANA SOS</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-300">Use these device-based options to call emergency services or prepare a message to someone you trust. This page is not monitored. TRANA cannot dispatch assistance or confirm delivery.</p>
    </header>
    <TranaSOSSection />
  </div>;
}
