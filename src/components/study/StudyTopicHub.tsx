import { useEffect, useMemo, useState } from "react";
import { BookOpen, ChevronDown, Download, ExternalLink, Printer, Search } from "lucide-react";
import { SEED_LIBRARY_DOMAIN_FOLDERS } from "@/lib/student-library-domain-seeds";
import { fetchActSections, fetchSectionDetail, SEED_ACTS } from "@/lib/student-legal-library";
import type { DomainJudgmentExtended, LawDomainId } from "@/lib/student-study-domains";
import { STUDY_CENTRE_ADVANCED_LESSONS, STUDY_CENTRE_LESSONS } from "@/lib/study-centre-lessons";

type Props = { domainId: LawDomainId; title: string; judgments: DomainJudgmentExtended[] };

function ActSectionLesson({ actCode, section, heading, sourceUrl }: { actCode: string; section: string; heading: string; sourceUrl: string }) {
  const [detail, setDetail] = useState<Awaited<ReturnType<typeof fetchSectionDetail>>>(null);
  const [loading, setLoading] = useState(false);
  const load = () => {
    if (detail || loading) return;
    setLoading(true);
    void fetchSectionDetail(actCode, section).then(setDetail).finally(() => setLoading(false));
  };
  return <details onToggle={(event) => { if (event.currentTarget.open) load(); }} className="rounded-lg border border-white/10 bg-black/20 p-3">
    <summary className="cursor-pointer text-sm font-medium text-white">Section {section}: {heading || "Provision"}</summary>
    {loading && <p className="mt-2 text-xs text-neutral-400">Loading the section text and study notes…</p>}
    {detail && <div className="mt-3 space-y-3">
      <section><h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-200">Primary text</h4><p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-neutral-200">{detail.bare_act_text}</p>{!detail.is_official_gazette && <p className="mt-1 text-xs text-amber-200">Verify this wording in the linked official Act.</p>}</section>
      <section className="rounded-lg border border-sky-300/15 bg-sky-950/20 p-3"><h4 className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Plain-language teaching</h4><p className="mt-1 text-sm leading-6 text-neutral-200">{detail.simple_explanation}</p>{detail.explanation_disclaimer && <p className="mt-1 text-xs text-neutral-400">{detail.explanation_disclaimer}</p>}</section>
      {detail.ingredients.length > 0 && <section><h4 className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Elements to prove</h4><ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-6 text-neutral-200">{detail.ingredients.map((item, i) => <li key={i}>{item}</li>)}</ol></section>}
      {detail.punishment && <p className="text-sm leading-6 text-neutral-300"><b className="text-amber-100">Penalty / consequence:</b> {detail.punishment}</p>}
      <div className="rounded-lg border border-emerald-300/15 bg-emerald-950/15 p-3"><h4 className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Faculty method</h4><p className="mt-1 text-sm leading-6 text-neutral-200">State the rule, break it into elements, identify evidence for and against each element, test any exception or proviso, then explain the legal consequence. Distinguish what must be proved from what is only alleged.</p></div>
      {detail.case_laws.length > 0 && <section><h4 className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Cases linked to this section</h4><div className="mt-2 space-y-2">{detail.case_laws.map((item) => <a key={item.id} href={item.full_url || "#"} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-white/10 p-3 hover:border-purple-300/30"><b className="text-sm text-white">{item.case_name}</b><p className="mt-1 text-xs leading-5 text-neutral-300">{item.key_principle}</p>{item.citation && <span className="text-[10px] text-neutral-400">{item.citation}</span>}</a>)}</div></section>}
      <a href={detail.source_url || sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-emerald-400/20 px-3 py-2 text-xs text-emerald-200">Verify full primary text<ExternalLink className="h-3.5 w-3.5" /></a>
    </div>}
  </details>;
}

const escapeHtml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

/** Topic-by-topic reading room, populated from the same Acts and provisions as the Legal Library. */
export function StudyTopicHub({ domainId, title, judgments }: Props) {
  const [query, setQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [sectionRows, setSectionRows] = useState<any[]>([]);
  const folder = SEED_LIBRARY_DOMAIN_FOLDERS.find((item) => item.domain_id === domainId);
  const volumes = domainId === "criminal-law"
    ? SEED_ACTS.map((act) => ({
      id: act.id,
      short_name: act.short_name,
      full_name: act.full_name,
      year: act.year,
      status: act.status,
      official_url: act.official_url || "https://www.indiacode.nic.in/",
      summary: act.description,
      key_provisions: (act.chapters || []).map((chapter) => ({
        ref: `Chapter ${chapter.number} · sections ${chapter.range}`,
        title: chapter.title,
        text: `Topic map for sections ${chapter.range}. Open the linked Act for its complete section text, illustrations, explanations, provisos, and amendments.`,
      })),
    }))
    : folder?.volumes ?? [];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  useEffect(() => {
    if (domainId !== "criminal-law" || !selectedBook) { setSectionRows([]); return; }
    const act = SEED_ACTS.find((item) => item.id === selectedBook);
    if (!act) return;
    let cancelled = false;
    void fetchActSections(act.code, query || undefined, 600, 0).then((result) => {
      if (!cancelled) setSectionRows(result.sections || []);
    });
    return () => { cancelled = true; };
  }, [domainId, selectedBook, query]);
  const filteredVolumes = useMemo(() => volumes.filter((volume) => {
    if (selectedBook && volume.id !== selectedBook) return false;
    if (!normalizedQuery) return true;
    return [volume.short_name, volume.full_name, volume.summary, ...volume.key_provisions.flatMap((p) => [p.ref, p.title, p.text])]
      .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
  }), [volumes, normalizedQuery, selectedBook]);

  const printGuide = () => {
    const lessons = [...STUDY_CENTRE_LESSONS[domainId].lessons, ...STUDY_CENTRE_ADVANCED_LESSONS[domainId]];
    const volumeHtml = volumes.map((volume) => `
      <section class="volume">
        <h2>${escapeHtml(volume.short_name)} <small>${escapeHtml(volume.status)}</small></h2>
        <p>${escapeHtml(volume.summary)}</p>
        <p><a href="${escapeHtml(volume.official_url)}">Open the primary source: ${escapeHtml(volume.full_name)}</a></p>
        ${volume.key_provisions.map((provision) => `<article><h3>${escapeHtml(provision.ref)} — ${escapeHtml(provision.title)}</h3><blockquote>${escapeHtml(provision.text)}</blockquote><p><b>Faculty reading:</b> Identify who the rule governs, its conditions, legal effect, safeguards, and any exception. Restate the rule in your own words, then test each element against a hypothetical fact pattern.</p></article>`).join("")}
      </section>`).join("");
    const casesHtml = judgments.map((judgment, index) => `<article class="lesson"><h2>${index + 1}. ${escapeHtml(judgment.case_name)}</h2><p class="meta">${escapeHtml(judgment.citation)} · ${escapeHtml(judgment.bench)} · ${escapeHtml(judgment.date)}</p><h3>Facts and procedural context</h3><p>${escapeHtml(judgment.summary)}</p><h3>Principle and ratio</h3><p>${escapeHtml(judgment.legal_significance)}</p>${judgment.exam_application ? `<h3>Apply the precedent</h3><p>${escapeHtml(judgment.exam_application)}</p>` : ""}<p><b>Argument exercise:</b> From the linked full judgment, identify each side's best submission, the issue the court had to resolve, and which reasoning was necessary to the result. Compare those facts with a new hypothetical before applying the ratio.</p>${judgment.source_url ? `<p><a href="${escapeHtml(judgment.source_url)}">Open the complete judgment: ${escapeHtml(judgment.source_label || judgment.case_name)}</a></p>` : ""}</article>`).join("");
    const lessonHtml = lessons.map((lesson, i) => `<article class="lesson"><h2>${i + 1}. ${escapeHtml(lesson.topic)}</h2><h3>Explanation</h3><p>${escapeHtml(lesson.explanation)}</p><h3>Apply to facts</h3><p>${escapeHtml(lesson.application)}</p>${lesson.workedExample ? `<h3>Worked hypothetical</h3><p>${escapeHtml(lesson.workedExample)}</p>` : ""}${lesson.keyDistinction ? `<h3>Key distinction</h3><p>${escapeHtml(lesson.keyDistinction)}</p>` : ""}<h3>Exam focus</h3><p>${escapeHtml(lesson.examFocus)}</p>${lesson.selfCheck ? `<h3>Self-check</h3><p>${escapeHtml(lesson.selfCheck)}</p>` : ""}</article>`).join("");
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)} — Study Guide</title><style>
      @page{size:A4;margin:18mm}body{font:11pt/1.6 Georgia,serif;color:#17202a;max-width:180mm;margin:auto}h1,h2,h3{font-family:Arial,sans-serif;line-height:1.25}h1{font-size:25pt;border-bottom:2px solid #9a6a19;padding-bottom:8pt}h2{font-size:17pt;margin-top:24pt;color:#402d13}h3{font-size:12pt;margin-bottom:4pt}.meta{color:#57606a}.lesson,.volume{break-inside:avoid-page;border-top:1px solid #c9cdd2;padding-top:12pt;margin-top:15pt}blockquote{border-left:3px solid #9a6a19;padding:8pt 12pt;margin:8pt 0;background:#f6f2e9}a{color:#174e87;overflow-wrap:anywhere}small{font-size:9pt;color:#58616b}footer{border-top:1px solid #aaa;margin-top:30pt;padding-top:8pt;font-size:9pt;color:#555}@media print{a{color:#17202a;text-decoration:underline}h2,h3{break-after:avoid}}
</style></head><body><h1>${escapeHtml(title)} - Study Centre Guide</h1><p class="meta">Structured lessons, legal library topics, guided case briefs, and official source links. Use the browser print dialog to save or print a copy.</p><h2>Course overview</h2><p>${escapeHtml(STUDY_CENTRE_LESSONS[domainId].introduction)}</p><h2>Course lessons</h2>${lessonHtml}<h2>Legal Library topics and provisions</h2>${volumeHtml}<h2>Case law walkthroughs</h2>${casesHtml || "<p>No case briefs are currently available for this field.</p>"}<footer>Educational reference. Verify current official text, amendments, commencement notifications, applicable rules, and controlling judgments. Case briefs summarize; consult the linked full judgments for the court's complete reasoning and submissions. This guide is not legal advice.</footer><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),350))</script></body></html>`);
    printWindow.document.close();
  };

  return <section className="space-y-5" aria-labelledby="topic-hub-heading">
    <header className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#21180b]/90 via-[#120f0b]/95 to-[#0d0d12] p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="rounded-xl border border-amber-300/20 bg-amber-500/10 p-2 text-amber-200"><BookOpen className="h-5 w-5" /></span>
          <div><p className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300">Topic-by-topic learning hub</p><h2 id="topic-hub-heading" className="mt-1 text-lg font-semibold text-white">{title}: library and course map</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-neutral-300">Open each book to study its indexed topics and provisions. Read the source text, then use the faculty prompts to identify the rule, conditions, legal effect, safeguards, and application to facts.</p></div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/study-guides/${domainId}.pdf`} download className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/25 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-100 transition hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"><Download className="h-4 w-4" />Download PDF guide</a>
          <button type="button" onClick={printGuide} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-neutral-100 transition hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"><Printer className="h-4 w-4" />Print / Save as PDF</button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-300"><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5">{volumes.length} library books</span><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5">{volumes.reduce((total, volume) => total + volume.key_provisions.length, 0)} indexed topics</span><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5">{STUDY_CENTRE_LESSONS[domainId].lessons.length + STUDY_CENTRE_ADVANCED_LESSONS[domainId].length} classroom lessons</span></div>
    </header>

    <label className="flex min-h-11 items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 text-sm text-neutral-400 focus-within:border-amber-300/40"><Search className="h-4 w-4 shrink-0" /><span className="sr-only">Search books, topics, and provisions</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title} books and topics`} className="w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-neutral-500" /></label>

    <div className="flex flex-wrap gap-2" aria-label={`${title} subject selector`}>
      <button type="button" onClick={() => setSelectedBook("")} aria-pressed={!selectedBook} className={`rounded-full border px-3 py-2 text-xs transition ${!selectedBook ? "border-amber-300/40 bg-amber-500/15 text-amber-100" : "border-white/10 text-neutral-300 hover:border-amber-300/30"}`}>All topics</button>
      {volumes.map((volume) => <button key={volume.id} type="button" onClick={() => setSelectedBook(volume.id)} aria-pressed={selectedBook === volume.id} className={`rounded-full border px-3 py-2 text-xs transition ${selectedBook === volume.id ? "border-amber-300/40 bg-amber-500/15 text-amber-100" : "border-white/10 text-neutral-300 hover:border-amber-300/30"}`}>{volume.short_name}</button>)}
    </div>

    {filteredVolumes.length === 0 ? <p className="rounded-xl border border-white/10 p-6 text-center text-sm text-neutral-400">No matching library topics. Try another title or section number.</p> : <div className="space-y-3">
      {filteredVolumes.map((volume, index) => <details key={volume.id} open={Boolean(normalizedQuery) || selectedBook === volume.id || (index === 0 && domainId === "criminal-law")} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#100d16]/90 transition-colors open:border-amber-400/30 open:shadow-lg open:shadow-black/20">
        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-white/[0.035] sm:px-5 [&::-webkit-details-marker]:hidden"><span className="min-w-0"><span className="block text-[10px] font-mono uppercase tracking-wider text-amber-300">Volume {index + 1} · {volume.year} · {volume.status}</span><span className="mt-1 block font-semibold text-white">{volume.short_name}</span><span className="mt-1 block text-xs text-neutral-400">{volume.key_provisions.length} topics and provisions</span></span><ChevronDown className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-open:rotate-180" /></summary>
        <div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4 sm:px-5"><div className="rounded-xl border border-amber-300/15 bg-amber-950/10 p-4"><h3 className="text-sm font-semibold text-amber-100">What is {volume.short_name}?</h3><p className="mt-1.5 text-sm leading-7 text-neutral-200">{volume.summary}</p><p className="mt-2 text-xs leading-5 text-neutral-400">Start with the Act's scope, commencement and definitions. Then follow its chapters in order; connect each provision to its purpose, elements, procedure, remedy and exceptions.</p></div><a href={volume.official_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 text-xs text-emerald-200 transition hover:border-emerald-300/50 hover:text-white"><span>Open complete primary text: {volume.full_name}</span><ExternalLink className="h-3.5 w-3.5" /></a>
          {domainId === "criminal-law" && selectedBook === volume.id && <section className="space-y-2 rounded-xl border border-sky-300/15 bg-sky-950/10 p-4"><h3 className="text-sm font-semibold text-sky-100">Every available section</h3><p className="text-xs text-neutral-400">Open a section for its available primary wording, plain-language explanation, elements, consequences, linked case law, and a faculty method. Index-only entries link you to the Act.</p>{sectionRows.length ? sectionRows.map((row) => <ActSectionLesson key={`${volume.id}-${row.section}`} actCode={SEED_ACTS.find((act) => act.id === volume.id)?.code || volume.short_name} section={String(row.section)} heading={row.heading || "Provision"} sourceUrl={volume.official_url} />) : <p className="text-sm text-neutral-400">Loading section index…</p>}</section>}
          <div className="grid gap-3">{volume.key_provisions.map((provision) => <article key={`${volume.id}-${provision.ref}`} className="rounded-xl border border-white/10 bg-black/20 p-4 transition duration-200 hover:border-amber-300/25 hover:bg-black/30"><h3 className="text-sm font-semibold text-amber-100">{provision.ref}: {provision.title}</h3><p className="mt-3 border-l-2 border-amber-400/40 pl-3 text-sm leading-7 text-neutral-200"><span className="mb-1 block text-[10px] font-mono uppercase tracking-wider text-neutral-400">{domainId === "criminal-law" ? "Chapter and section map" : "Provision text in the Legal Library"}</span>{provision.text}</p><div className="mt-3 rounded-lg border border-sky-400/15 bg-sky-950/20 p-3"><h4 className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Faculty walkthrough</h4><p className="mt-1.5 text-sm leading-6 text-neutral-200">{domainId === "criminal-law" ? <>Study this chapter by reading each section in sequence. For every offence or procedure, identify <b>who</b> the rule governs, its elements or triggering conditions, legal effect, safeguards, and exceptions. Then restate it in plain language and test it against a hypothetical. The complete current wording, illustrations, explanations, provisos, and amendments are in the linked Act.</> : <>Read the rule closely. Identify <b>who</b> it applies to, <b>when</b> it operates, what it <b>requires or permits</b>, and the legal consequence. Restate it in plain language, then test each condition against a hypothetical. Check the linked current Act for the complete wording, explanations, provisos, and amendments.</>}</p><p className="mt-2 text-xs text-sky-100/80"><b>Study prompt:</b> What facts must be proved to invoke this provision, and which fact would create the strongest counterargument?</p></div></article>)}</div>
        </div>
      </details>)}
    </div>}

    {judgments.length > 0 && <section className="space-y-3" aria-labelledby="case-walkthroughs-heading"><div><p className="text-[10px] font-mono uppercase tracking-[0.18em] text-purple-300">Read judgments as a lawyer</p><h3 id="case-walkthroughs-heading" className="mt-1 text-lg font-semibold text-white">Case law walkthroughs</h3><p className="mt-1 text-sm leading-6 text-neutral-400">Each case opens as a guided brief. Use the complete linked judgment to inspect the parties' actual submissions; the prompts help you trace facts, issues, reasoning, and the ratio without inventing arguments.</p></div><div className="space-y-3">{judgments.map((judgment, index) => <details key={judgment.id || judgment.case_name} className="group overflow-hidden rounded-2xl border border-purple-300/15 bg-[#100d16]/90 open:border-purple-300/35"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="min-w-0"><span className="block text-[10px] font-mono uppercase tracking-wider text-purple-300">Case {index + 1} · {judgment.citation}</span><span className="mt-1 block font-semibold text-white">{judgment.case_name}</span></span><ChevronDown className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-open:rotate-180" /></summary><div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4 sm:px-5"><div className="grid gap-3 md:grid-cols-2"><div className="rounded-xl border border-white/10 bg-black/20 p-4"><h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Facts and procedural context</h4><p className="mt-2 text-sm leading-7 text-neutral-200">{judgment.summary}</p></div><div className="rounded-xl border border-purple-400/20 bg-purple-950/20 p-4"><h4 className="text-[10px] font-mono uppercase tracking-wider text-purple-200">Legal principle and ratio</h4><p className="mt-2 text-sm leading-7 text-neutral-100">{judgment.legal_significance}</p></div></div><div className="rounded-xl border border-sky-400/15 bg-sky-950/20 p-4"><h4 className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Issues and arguments: guided reading</h4><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-neutral-200"><li>What precise legal question did the court need to decide?</li><li>Read each side's submissions in the full judgment. What rule and facts support each position?</li><li>Which facts or safeguards did the court treat as decisive, and why?</li><li>Separate the holding from the reasoning necessary to reach it. What facts would distinguish a later case?</li></ol></div>{judgment.exam_application && <p className="rounded-xl border border-amber-400/15 bg-amber-950/15 p-4 text-sm leading-6 text-amber-100"><b className="mr-2 text-amber-200">Apply it:</b>{judgment.exam_application}</p>}{judgment.source_url && <a href={judgment.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 text-xs text-emerald-200 hover:border-emerald-300/50 hover:text-white">Open complete judgment: {judgment.source_label || judgment.case_name}<ExternalLink className="h-3.5 w-3.5" /></a>}</div></details>)}</div></section>}
  </section>;
}
