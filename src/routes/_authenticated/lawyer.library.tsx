import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, ExternalLink, Library, Search, ArrowLeft, Scale } from "lucide-react";
import { SEED_ACTS, type Act } from "@/lib/student-legal-library";
import { fetchLibraryDomainFolders, SEED_LIBRARY_DOMAIN_FOLDERS, type LibraryDomainFolder, type LibraryVolume } from "@/lib/student-study-domains";
import { LibraryBackdrop } from "@/components/LibraryBackdrop";

export const Route = createFileRoute("/_authenticated/lawyer/library")({
  head: () => ({ meta: [{ title: "Legal Library — TRANA Lawyers" }, { name: "description", content: "Bare acts and legal field reference volumes for advocates." }] }),
  component: LawyerLibraryPage,
});

function LawyerLibraryPage() {
  const [folders, setFolders] = useState<LibraryDomainFolder[]>(SEED_LIBRARY_DOMAIN_FOLDERS);
  const [query, setQuery] = useState("");
  const [folderId, setFolderId] = useState<string | null>(null);
  const [volumeId, setVolumeId] = useState<string | null>(null);
  const [criminal, setCriminal] = useState(false);

  useEffect(() => { fetchLibraryDomainFolders().then((loaded) => { if (loaded.length) setFolders(loaded); }); }, []);
  const folder = folders.find((item) => item.domain_id === folderId);
  const volume = folder?.volumes.find((item) => item.id === volumeId);
  const matches = (text: string) => text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  const criminalActs = SEED_ACTS.filter((act) => matches(`${act.short_name} ${act.full_name} ${act.description}`));
  const visibleFolders = folders.filter((item) => matches(`${item.folder_title} ${item.description} ${item.volumes.map((v) => `${v.short_name} ${v.full_name}`).join(" ")}`));

  return <div className="relative isolate mx-auto max-w-6xl space-y-6">
    <LibraryBackdrop />
    <div className="relative z-10 space-y-6">
    <header className="border-b border-[#34302a] pb-5">
      <div className="flex items-center gap-3"><Library className="h-6 w-6 text-amber-200"/><h1 className="font-display text-3xl text-white md:text-4xl">Legal Library</h1></div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#d0d0d0]">Quick reference to central bare acts and curated field volumes. Open the linked official text to confirm current wording, amendments, and commencement.</p>
    </header>
    <label className="relative block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"/><input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search a legal field, Act, or topic" className="w-full border border-white/20 bg-[#0b0b0d]/90 py-3 pl-10 pr-3 text-sm text-white outline-none placeholder:text-neutral-400 focus:border-amber-200"/></label>

    {(folder || criminal) ? <section className="space-y-5 border border-[#57452a]/70 bg-[#111]/90 p-5 md:p-7">
      <button type="button" onClick={() => { setFolderId(null); setVolumeId(null); setCriminal(false); }} className="inline-flex items-center gap-2 text-sm text-amber-100 hover:text-white"><ArrowLeft className="h-4 w-4"/>All legal fields</button>
      {criminal ? <><h2 className="font-display text-2xl text-white">Criminal Law · Bare Acts</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{criminalActs.map((act) => <ActCard key={act.id} act={act}/>)}</div></> : folder && <>
        <div><p className="font-mono text-[0.65rem] uppercase tracking-wider text-amber-100">{folder.volumes.length} reference volumes</p><h2 className="mt-1 font-display text-2xl text-white">{folder.folder_title}</h2><p className="mt-2 text-sm text-[#ccc]">{folder.description}</p></div>
        {volume ? <VolumeReader volume={volume}/> : <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{folder.volumes.filter((item) => matches(`${item.short_name} ${item.full_name} ${item.summary}`)).map((item) => <button key={item.id} onClick={() => setVolumeId(item.id)} className="group border border-white/15 bg-[#0b0b0d]/90 p-5 text-left transition-colors hover:border-amber-200/60"><BookOpen className="h-5 w-5 text-amber-100"/><span className="mt-3 block text-xs text-[#aaa]">{item.year} · {item.status}</span><span className="mt-1 block font-display text-lg text-white">{item.short_name}</span><span className="mt-2 block text-xs leading-relaxed text-[#bbb]">{item.summary}</span><span className="mt-4 block text-xs text-amber-100">Open volume →</span></button>)}</div>}
      </>}
    </section> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <button onClick={() => setCriminal(true)} className="group border border-amber-200/35 bg-gradient-to-br from-[#30200e]/95 to-[#100d09] p-5 text-left hover:border-amber-100/70"><Scale className="h-6 w-6 text-amber-100"/><span className="mt-4 block text-xs uppercase tracking-wider text-amber-100">{SEED_ACTS.length} central Acts</span><span className="mt-1 block font-display text-xl text-white">Criminal Law</span><span className="mt-2 block text-xs leading-relaxed text-[#ccc]">BNS, BNSS, BSA, legacy codes, and special criminal statutes.</span><span className="mt-4 block text-xs text-amber-100">Open criminal vault →</span></button>
      {visibleFolders.map((item) => <button key={item.domain_id} onClick={() => { setFolderId(item.domain_id); setVolumeId(null); }} className="group border border-white/15 bg-[#111]/90 p-5 text-left transition-colors hover:border-amber-100/50"><BookOpen className="h-5 w-5 text-amber-100"/><span className="mt-3 block text-xs text-[#aaa]">{item.volumes.length} volumes</span><span className="mt-1 block font-display text-lg text-white">{item.folder_title}</span><span className="mt-2 block text-xs leading-relaxed text-[#bbb]">{item.description}</span><span className="mt-4 block text-xs text-amber-100">Open field →</span></button>)}
    </div>}
    <p className="border border-amber-200/25 bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-50">The field volumes are reference guides and selected provisions, not a substitute for the full, current Gazette text. Commencement and amendments may vary by Act and provision.</p>
    </div>
  </div>;
}

function ActCard({ act }: { act: Act }) {
  return <article className="border border-white/15 bg-[#0b0b0d]/90 p-5"><BookOpen className="h-5 w-5 text-amber-100"/><p className="mt-3 text-xs text-[#aaa]">{act.year} · {act.status}</p><h3 className="mt-1 font-display text-lg text-white">{act.full_name}</h3><p className="mt-2 text-xs leading-relaxed text-[#ccc]">{act.description}</p>{act.official_url && <a href={act.official_url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs text-amber-100 underline underline-offset-4">Open official Act<ExternalLink className="h-3.5 w-3.5"/></a>}</article>;
}

function VolumeReader({ volume }: { volume: LibraryVolume }) {
  return <article className="border border-white/15 bg-[#0b0b0d]/90 p-5 md:p-7"><div className="flex items-start justify-between gap-4"><div><p className="text-xs text-amber-100">{volume.year} · {volume.status}</p><h3 className="mt-1 font-display text-xl text-white">{volume.full_name}</h3></div><a href={volume.official_url} target="_blank" rel="noreferrer" aria-label="Open official Act" className="shrink-0 text-amber-100"><ExternalLink className="h-5 w-5"/></a></div><p className="mt-4 text-sm leading-relaxed text-[#ddd]">{volume.summary}</p>{volume.key_provisions.length > 0 ? <div className="mt-5 space-y-3">{volume.key_provisions.map((provision) => <div key={`${provision.ref}-${provision.title}`} className="border-l-2 border-amber-200/60 pl-4"><h4 className="text-sm font-medium text-white">{provision.ref} · {provision.title}</h4><p className="mt-1 text-sm leading-relaxed text-[#ccc]">{provision.text}</p></div>)}</div> : <p className="mt-5 text-sm text-[#bbb]">Open the official source for the full bare-act text and section-level content.</p>}<a href={volume.official_url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 bg-amber-100 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black">Open official full text<ExternalLink className="h-4 w-4"/></a></article>;
}
