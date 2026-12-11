import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, FileText, HeartHandshake, MapPin, Phone, Scale, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard/justice-access")({
  head: () => ({
    meta: [
      { title: "Justice Access — Citizens Dashboard — TRANA" },
      { name: "description", content: "Find official free legal aid and court-connected support in India." },
    ],
  }),
  component: JusticeAccessPage,
});

const eligibility = [
  "Women and children",
  "Members of Scheduled Castes or Scheduled Tribes",
  "Victims of human trafficking or begar",
  "Persons with disabilities",
  "Industrial workmen",
  "People in custody",
  "Victims of mass disaster, violence, caste atrocity, flood, drought, earthquake or industrial disaster",
  "People who meet the income ceiling set by the relevant State/UT or central rules",
];

function JusticeAccessPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      <Link to="/dashboard" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs text-neutral-300 transition hover:border-emerald-300/30 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Citizens Dashboard
      </Link>

      <header className="relative overflow-hidden rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-[#10251f] via-[#11141b] to-[#171126] p-6 sm:p-9">
        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-200"><Scale className="h-3.5 w-3.5" /> Citizens · Justice Access</span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">Find a path to legal help.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-300">Use official legal services to ask about free legal aid, locate the right authority, and prepare the information they may need. TRANA helps you find the route; the legal services authority decides eligibility and assistance.</p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="apple-glass-card group flex flex-col justify-between gap-5 border border-emerald-300/20 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:shadow-[0_18px_44px_rgba(16,185,129,0.12)] sm:p-6">
          <div>
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><Phone className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">National Legal Services Authority</p><h2 className="mt-1 text-xl font-semibold text-white">Call the legal aid helpline</h2></div></div>
            <p className="mt-4 text-sm leading-6 text-neutral-300">NALSA lists <strong className="text-white">15100</strong> as its toll-free helpline for people seeking legal assistance and guidance.</p>
          </div>
          <a href="tel:15100" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-emerald-100">Call 15100 <ArrowUpRight className="h-4 w-4" /></a>
        </article>

        <article className="apple-glass-card flex flex-col justify-between gap-5 border border-purple-300/15 p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-400/10 text-purple-200"><MapPin className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Local legal services authority</p><h2 className="mt-1 text-xl font-semibold text-white">Find your DLSA or apply</h2></div></div>
            <p className="mt-4 text-sm leading-6 text-neutral-300">The District Legal Services Authority is generally based at the district court. You can also approach a Taluk, State, High Court or Supreme Court Legal Services Committee depending on your matter.</p>
          </div>
          <a href="https://nalsa.gov.in/legal-aid/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-purple-100 transition hover:bg-purple-400/20">Official NALSA legal aid page <ExternalLink className="h-4 w-4" /></a>
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="apple-glass-card space-y-5 p-5 sm:p-7">
          <div className="flex items-start gap-3"><span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Legal Services Authorities Act, 1987 · Section 12</p><h2 className="mt-1 text-xl font-semibold text-white">Who may qualify for free legal services?</h2><p className="mt-2 text-sm leading-6 text-neutral-300">These are common statutory categories. Eligibility is assessed by the appropriate authority, and income limits vary by jurisdiction and forum.</p></div></div>
          <ul className="grid gap-2 sm:grid-cols-2">{eligibility.map((item) => <li key={item} className="flex gap-2.5 rounded-xl border border-white/10 bg-black/20 p-3 text-sm leading-5 text-neutral-200"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}</ul>
          <a href="https://nalsa.gov.in/faqs/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-xs text-emerald-200 hover:text-white">Read NALSA eligibility guidance <ExternalLink className="h-3.5 w-3.5" /></a>
        </article>

        <article className="apple-glass-card space-y-5 p-5 sm:p-7">
          <div className="flex items-start gap-3"><span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-200"><FileText className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-amber-200">Prepare before you contact them</p><h2 className="mt-1 text-xl font-semibold text-white">Make the first conversation easier</h2></div></div>
          <ol className="space-y-3 text-sm leading-6 text-neutral-300"><li><b className="text-white">1. Explain the issue briefly.</b> Say what happened, where, and when.</li><li><b className="text-white">2. Share deadlines.</b> Mention any hearing date, notice, arrest, or response deadline first.</li><li><b className="text-white">3. Keep useful papers together.</b> Bring notices, orders, case numbers, identity details, and any eligibility documents you have.</li><li><b className="text-white">4. Ask what happens next.</b> Request the application reference number and how to follow up.</li></ol>
          <div className="rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-4 text-xs leading-5 text-neutral-300"><b className="text-amber-100">Privacy tip:</b> Share sensitive documents only through the official legal services channel you choose. TRANA does not submit an application on your behalf.</div>
        </article>
      </section>

      <section className="apple-glass-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><HeartHandshake className="h-5 w-5" /></span><div><h2 className="font-display text-lg font-semibold text-white">Need help understanding a document?</h2><p className="mt-1 text-sm text-neutral-400">Use TRANA's existing citizen first-aid tools, then contact a qualified legal services provider for advice.</p></div></div>
        <div className="flex flex-col gap-2 sm:flex-row"><Link to="/dashboard/chat" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white transition hover:border-emerald-300/30 hover:bg-white/[0.04]">Legal First Aid <ArrowUpRight className="h-4 w-4" /></Link><Link to="/dashboard/analyse" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-neutral-200">Complaint Analyser <ArrowUpRight className="h-4 w-4" /></Link></div>
      </section>

      <p className="text-center text-[11px] leading-5 text-neutral-500">Justice Access provides information and links to public services. It does not determine eligibility, provide legal advice, or create a lawyer-client relationship.</p>
    </div>
  );
}
