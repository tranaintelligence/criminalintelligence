import { useMemo, useState } from "react";
import { ExternalLink, Search, ShieldCheck } from "lucide-react";
import { OFFICIAL_JUSTICE_LINKS, RIGHTS_SCENARIOS } from "@/lib/justice-access-content";

export function KnowYourRightsSection() {
  const [selected, setSelected] = useState(RIGHTS_SCENARIOS[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const scenarios = useMemo(() => RIGHTS_SCENARIOS.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())), [query]);
  const active = RIGHTS_SCENARIOS.find((item) => item.id === selected);
  return <div className="space-y-5">
    <section className="apple-glass-card space-y-4 p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Police Rights Assistant</p><h2 className="mt-1 text-xl font-semibold text-white">What is happening?</h2><p className="mt-2 text-sm leading-6 text-neutral-300">Choose the situation closest to yours. These general explanations do not decide the facts or replace advice from a lawyer.</p></div></div>
      <label className="relative block"><Search className="absolute left-3 top-3 h-4 w-4 text-neutral-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-h-10 w-full rounded-xl border border-white/10 bg-black/25 pl-10 pr-3 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/40 focus:outline-none" placeholder="Find a situation" aria-label="Search rights scenarios" /></label>
      <div className="grid gap-2 sm:grid-cols-2">{scenarios.map((item) => <button key={item.id} type="button" onClick={() => setSelected(item.id)} className={`min-h-12 rounded-xl border p-3 text-left text-sm transition ${selected === item.id ? "border-sky-300/35 bg-sky-300/10 text-white" : "border-white/10 bg-white/[0.025] text-neutral-300 hover:border-white/20"}`}>{item.title}</button>)}</div>
      {!scenarios.length && <p className="text-sm text-neutral-400">No matching scenario. Try a shorter search.</p>}
    </section>
    {active && <section className="apple-glass-card space-y-5 p-5 sm:p-7">
      <div><p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Selected situation</p><h2 className="mt-1 text-2xl font-semibold text-white">{active.title}</h2><p className="mt-2 text-sm leading-6 text-neutral-300">{active.summary}</p></div>
      <div className="grid gap-4 lg:grid-cols-2"><article className="rounded-2xl border border-white/10 bg-black/20 p-4"><h3 className="font-semibold text-white">What it may mean</h3><p className="mt-2 text-sm leading-6 text-neutral-300">{active.whatItMeans}</p></article><article className="rounded-2xl border border-white/10 bg-black/20 p-4"><h3 className="font-semibold text-white">What you can reasonably do</h3><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-300">{active.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul></article></div>
      <article className="rounded-2xl border border-purple-300/15 bg-purple-300/[0.035] p-4"><h3 className="font-semibold text-white">Rights and safeguards</h3><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-300">{active.rights.map((right) => <li key={right}>{right}</li>)}</ul></article>
      <p className="rounded-xl border border-amber-300/20 bg-amber-300/[0.05] p-4 text-sm leading-6 text-amber-100">{active.urgent}</p>
      <div><h3 className="text-sm font-semibold text-white">Official sources</h3><div className="mt-2 flex flex-wrap gap-2">{active.sources.map((source) => <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 text-xs text-sky-100 hover:border-sky-300/30">{source.label}<ExternalLink className="h-3.5 w-3.5" /></a>)}</div></div>
      <p className="text-xs leading-5 text-neutral-500">Voluntary questioning, a written attendance requirement, detention and arrest are different. Ask calmly whether you are free to leave and seek legal help if you are not. For urgent danger call 112; for free legal aid call 15100.</p>
    </section>}
    <div className="apple-glass-card p-4 text-xs leading-5 text-neutral-400">Primary references: Constitution of India; BNSS, including sections 35–38, 47–48, 57–58 and 179–181 where relevant; and cited Supreme Court decisions. <a className="text-sky-200 hover:text-white" href={OFFICIAL_JUSTICE_LINKS.supremeCourtJudgments} target="_blank" rel="noopener noreferrer">Browse Supreme Court judgments <ExternalLink className="inline h-3 w-3" /></a>. Rules and outcomes depend on the facts and current law.</div>
  </div>;
}
