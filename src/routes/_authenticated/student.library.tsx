import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import {
  Library,
  Search,
  BookOpen,
  Scale,
  Sparkles,
  Bookmark,
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  Copy,
  Check,
  FileText,
  Landmark,
  ShieldCheck,
  Tag,
  Layers,
  ChevronDown,
  Filter,
  Eye,
  AlignLeft,
  Folder,
  FolderOpen,
  Gavel,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import {
  Act,
  SectionDetail,
  StudentBookmark,
  fetchActs,
  fetchActDetails,
  fetchActSections,
  fetchSectionDetail,
  searchLegalLibrary,
  getStoredBookmarks,
  saveLocalBookmark,
  removeLocalBookmark,
  SEED_ACTS,
  POPULAR_SECTIONS,
  compareSectionNumbers,
} from "@/lib/student-legal-library";
import {
  LibraryDomainFolder,
  LibraryVolume,
  SEED_LIBRARY_DOMAIN_FOLDERS,
  fetchLibraryDomainFolders,
} from "@/lib/student-study-domains";

export const Route = createFileRoute("/_authenticated/student/library")({
  validateSearch: (
    search: Record<string, unknown>
  ): {
    act?: string | undefined;
    section?: string | undefined;
    folder?: string | undefined;
  } => {
    return {
      act: typeof search["act"] === "string" ? search["act"] : undefined,
      section:
        typeof search["section"] === "string" ? search["section"] : undefined,
      folder:
        typeof search["folder"] === "string" ? search["folder"] : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Legal Library — Criminal Vault & 15 Law Folders — TRANA Student" },
      {
        name: "description",
        content:
          "Authoritative Indian legal library organizing Criminal Law (13 statutes) in one dedicated vault and 15 other legal domain folders separately.",
      },
    ],
  }),
  component: StudentLibraryPage,
});

type LibraryTab = "bare_act" | "explanation" | "ingredients" | "caselaw" | "related";
type ReaderMode = "grid" | "reader";

const INDIA_CODE_PORTAL_URL = "https://indiacode.gov.in/";

function resolveIndiaCodeSourceUrl(url?: string) {
  if (!url || /indiacode\.nic\.in|mha\.gov\.in/i.test(url)) {
    return INDIA_CODE_PORTAL_URL;
  }

  return url;
}

const FOLDER_ACCENT_STYLES: Record<
  string,
  {
    card: string;
    topBar: string;
    iconBox: string;
    badge: string;
    chip: string;
    cta: string;
  }
> = {
  amber: {
    card: "bg-gradient-to-br from-[#2d1d09]/95 via-[#1a1005]/95 to-[#0c0702] border-amber-500/45 hover:border-amber-400 hover:shadow-[0_16px_36px_rgba(245,158,11,0.25)]",
    topBar: "bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-400",
    iconBox: "bg-amber-500/20 border-amber-400/50 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.3)]",
    badge: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    chip: "bg-amber-500/15 text-amber-200 border-amber-500/30",
    cta: "text-amber-300 group-hover:text-amber-100",
  },
  purple: {
    card: "bg-gradient-to-br from-[#291042]/95 via-[#180828]/95 to-[#0b0314] border-purple-500/45 hover:border-purple-400 hover:shadow-[0_16px_36px_rgba(168,85,247,0.25)]",
    topBar: "bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-500",
    iconBox: "bg-purple-500/20 border-purple-400/50 text-purple-200 shadow-[0_0_16px_rgba(168,85,247,0.3)]",
    badge: "bg-purple-500/20 text-purple-200 border-purple-400/40",
    chip: "bg-purple-500/15 text-purple-200 border-purple-500/30",
    cta: "text-purple-300 group-hover:text-purple-100",
  },
  sky: {
    card: "bg-gradient-to-br from-[#0b274d]/95 via-[#071832]/95 to-[#020a17] border-sky-500/45 hover:border-sky-400 hover:shadow-[0_16px_36px_rgba(14,165,233,0.25)]",
    topBar: "bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500",
    iconBox: "bg-sky-500/20 border-sky-400/50 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.3)]",
    badge: "bg-sky-500/20 text-sky-200 border-sky-400/40",
    chip: "bg-sky-500/15 text-sky-200 border-sky-500/30",
    cta: "text-sky-300 group-hover:text-sky-100",
  },
  indigo: {
    card: "bg-gradient-to-br from-[#19164a]/95 via-[#0f0d2e]/95 to-[#060514] border-indigo-500/45 hover:border-indigo-400 hover:shadow-[0_16px_36px_rgba(99,102,241,0.25)]",
    topBar: "bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-500",
    iconBox: "bg-indigo-500/20 border-indigo-400/50 text-indigo-200 shadow-[0_0_16px_rgba(99,102,241,0.3)]",
    badge: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
    chip: "bg-indigo-500/15 text-indigo-200 border-indigo-500/30",
    cta: "text-indigo-300 group-hover:text-indigo-100",
  },
  fuchsia: {
    card: "bg-gradient-to-br from-[#381142]/95 via-[#220929]/95 to-[#100414] border-fuchsia-500/45 hover:border-fuchsia-400 hover:shadow-[0_16px_36px_rgba(217,70,239,0.25)]",
    topBar: "bg-gradient-to-r from-fuchsia-500 via-pink-400 to-purple-500",
    iconBox: "bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.3)]",
    badge: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40",
    chip: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/30",
    cta: "text-fuchsia-300 group-hover:text-fuchsia-100",
  },
  emerald: {
    card: "bg-gradient-to-br from-[#093329]/95 via-[#05201a]/95 to-[#020e0b] border-emerald-500/45 hover:border-emerald-400 hover:shadow-[0_16px_36px_rgba(16,185,129,0.25)]",
    topBar: "bg-gradient-to-r from-emerald-400 via-teal-300 to-green-500",
    iconBox: "bg-emerald-500/20 border-emerald-400/50 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.3)]",
    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    chip: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30",
    cta: "text-emerald-300 group-hover:text-emerald-100",
  },
  rose: {
    card: "bg-gradient-to-br from-[#3d1221]/95 via-[#250a14]/95 to-[#120409] border-rose-500/45 hover:border-rose-400 hover:shadow-[0_16px_36px_rgba(244,63,94,0.25)]",
    topBar: "bg-gradient-to-r from-rose-500 via-pink-400 to-red-500",
    iconBox: "bg-rose-500/20 border-rose-400/50 text-rose-200 shadow-[0_0_16px_rgba(244,63,94,0.3)]",
    badge: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    chip: "bg-rose-500/15 text-rose-200 border-rose-500/30",
    cta: "text-rose-300 group-hover:text-rose-100",
  },
  teal: {
    card: "bg-gradient-to-br from-[#0a3434]/95 via-[#062121]/95 to-[#020f0f] border-teal-500/45 hover:border-teal-400 hover:shadow-[0_16px_36px_rgba(20,184,166,0.25)]",
    topBar: "bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-400",
    iconBox: "bg-teal-500/20 border-teal-400/50 text-teal-200 shadow-[0_0_16px_rgba(20,184,166,0.3)]",
    badge: "bg-teal-500/20 text-teal-200 border-teal-400/40",
    chip: "bg-teal-500/15 text-teal-200 border-teal-500/30",
    cta: "text-teal-300 group-hover:text-teal-100",
  },
  violet: {
    card: "bg-gradient-to-br from-[#25124d]/95 via-[#160a30]/95 to-[#0a0417] border-violet-500/45 hover:border-violet-400 hover:shadow-[0_16px_36px_rgba(139,92,246,0.25)]",
    topBar: "bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-500",
    iconBox: "bg-violet-500/20 border-violet-400/50 text-violet-200 shadow-[0_0_16px_rgba(139,92,246,0.3)]",
    badge: "bg-violet-500/20 text-violet-200 border-violet-400/40",
    chip: "bg-violet-500/15 text-violet-200 border-violet-500/30",
    cta: "text-violet-300 group-hover:text-violet-100",
  },
  cyan: {
    card: "bg-gradient-to-br from-[#082c40]/95 via-[#051b28]/95 to-[#020c13] border-cyan-500/45 hover:border-cyan-400 hover:shadow-[0_16px_36px_rgba(6,182,212,0.25)]",
    topBar: "bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-400",
    iconBox: "bg-cyan-500/20 border-cyan-400/50 text-cyan-200 shadow-[0_0_16px_rgba(6,182,212,0.3)]",
    badge: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
    chip: "bg-cyan-500/15 text-cyan-200 border-cyan-500/30",
    cta: "text-cyan-300 group-hover:text-cyan-100",
  },
  pink: {
    card: "bg-gradient-to-br from-[#3f1231]/95 via-[#26091d]/95 to-[#12040e] border-pink-500/45 hover:border-pink-400 hover:shadow-[0_16px_36px_rgba(236,72,153,0.25)]",
    topBar: "bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-500",
    iconBox: "bg-pink-500/20 border-pink-400/50 text-pink-200 shadow-[0_0_16px_rgba(236,72,153,0.3)]",
    badge: "bg-pink-500/20 text-pink-200 border-pink-400/40",
    chip: "bg-pink-500/15 text-pink-200 border-pink-500/30",
    cta: "text-pink-300 group-hover:text-pink-100",
  },
};

function StudentLibraryPage() {
  const searchParams = Route.useSearch();
  const queryAct = searchParams.act;
  const querySection = searchParams.section;
  const queryFolder = searchParams.folder;

  const [selectedCategory, setSelectedCategory] = useState<"all" | "core_criminal" | "special_criminal">("all");
  const [selectedCriminalFolder, setSelectedCriminalFolder] = useState(false);
  const [domainFolders, setDomainFolders] = useState<LibraryDomainFolder[]>(SEED_LIBRARY_DOMAIN_FOLDERS);
  const [selectedDomainFolder, setSelectedDomainFolder] = useState<LibraryDomainFolder | null>(null);
  const [selectedVolume, setSelectedVolume] = useState<LibraryVolume | null>(null);
  const [pendingLibraryBookmarkAnchor, setPendingLibraryBookmarkAnchor] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Selected Act & Section State
  const [selectedAct, setSelectedAct] = useState<Act | null>(null);
  const [actSections, setActSections] = useState<any[]>([]);
  const [loadingSections, setLoadingSections] = useState(false);
  const [selectedSection, setSelectedSection] = useState<SectionDetail | null>(null);
  const [activeDetailTab, setActiveDetailTab] = useState<LibraryTab>("bare_act");
  const [copied, setCopied] = useState(false);

  // Whole Act View Features
  const [actSearchQuery, setActSearchQuery] = useState("");
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<string>("all");
  const [readerMode, setReaderMode] = useState<ReaderMode>("grid");

  // Bookmarks
  const [bookmarks, setBookmarks] = useState<StudentBookmark[]>([]);
  const [showBookmarksDrawer, setShowBookmarksDrawer] = useState(false);
  const [noteInput, setNoteInput] = useState("");

  useEffect(() => {
    try {
      window.sessionStorage.removeItem(`trana_module_load_recovery:${window.location.pathname}`);
    } catch {
      // Session storage can be unavailable in restricted browser contexts.
    }
    setBookmarks(getStoredBookmarks());
    fetchLibraryDomainFolders().then((folders) => {
      if (folders.length > 0) setDomainFolders(folders);
    });
  }, []);

  useEffect(() => {
    if (selectedDomainFolder || selectedCriminalFolder || selectedAct) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedDomainFolder?.domain_id, selectedCriminalFolder, selectedAct?.id]);

  useEffect(() => {
    if (!pendingLibraryBookmarkAnchor || !selectedVolume) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(pendingLibraryBookmarkAnchor)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setPendingLibraryBookmarkAnchor(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pendingLibraryBookmarkAnchor, selectedVolume?.id]);

  // Open specific domain folder if ?folder=<domain_id> is passed
  useEffect(() => {
    if (queryFolder === "criminal-law") {
      setSelectedCriminalFolder(true);
      setSelectedDomainFolder(null);
      setSelectedAct(null);
      setSelectedSection(null);
    } else if (queryFolder && domainFolders.length > 0) {
      const matched = domainFolders.find((f) => f.domain_id === queryFolder);
      if (matched) {
        setSelectedCriminalFolder(false);
        setSelectedDomainFolder(matched);
        setSelectedVolume(null);
        setSelectedAct(null);
        setSelectedSection(null);
      }
    }
  }, [queryFolder, domainFolders]);

  // Reactively open act and section when URL parameters are passed (e.g. from "View Act" in converters)
  useEffect(() => {
    if (queryAct) {
      const norm = queryAct.toLowerCase().trim();
      const found = SEED_ACTS.find(
        (a) =>
          a.id.toLowerCase() === norm ||
          a.code.toLowerCase() === norm ||
          a.short_name.toLowerCase() === norm ||
          a.short_name.toLowerCase().replace(/\s+/g, "-") === norm
      );
      if (found) {
        setSelectedAct(found);
        if (querySection) {
          handleOpenSection(found.code, querySection);
        } else {
          setSelectedSection(null);
        }
      }
    }
  }, [queryAct, querySection]);

  // Global search debouncing
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await searchLegalLibrary(searchQuery);
        setSearchResults(results);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load all sections when an Act is selected (loads the whole Act up to 600 provisions)
  useEffect(() => {
    if (!selectedAct) {
      setActSections([]);
      return;
    }
    let isCancelled = false;
    async function loadSections() {
      setLoadingSections(true);
      const data = await fetchActSections(selectedAct!.code, undefined, 600);
      if (!isCancelled) {
        setActSections(data.sections || []);
        setLoadingSections(false);
      }
    }
    loadSections();
    return () => {
      isCancelled = true;
    };
  }, [selectedAct]);

  const filteredActs = useMemo(() => {
    if (selectedCategory === "all") return SEED_ACTS;
    return SEED_ACTS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Filter sections within the active Act
  const filteredActSections = useMemo(() => {
    let list = actSections;
    if (actSearchQuery.trim()) {
      const q = actSearchQuery.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.section.toLowerCase().includes(q) ||
          s.heading.toLowerCase().includes(q) ||
          (s.snippet && s.snippet.toLowerCase().includes(q))
      );
    }
    if (selectedChapterFilter !== "all" && selectedAct?.chapters) {
      const ch = selectedAct.chapters.find((c) => c.number === selectedChapterFilter);
      if (ch && ch.range) {
        const parts = ch.range.split("-").map((p) => parseInt(p.trim(), 10));
        if (parts.length === 2 && !isNaN(parts[0]!) && !isNaN(parts[1]!)) {
          const start = parts[0]!;
          const end = parts[1]!;
          list = list.filter((s) => {
            const num = parseInt(s.section, 10);
            return !isNaN(num) && num >= start && num <= end;
          });
        }
      }
    }
    return [...list].sort((a, b) =>
      compareSectionNumbers(String(a.section ?? ""), String(b.section ?? ""))
    );
  }, [actSections, actSearchQuery, selectedChapterFilter, selectedAct]);

  async function handleOpenSection(actCode: string, secNumber: string) {
    const detail = await fetchSectionDetail(actCode, secNumber);
    if (detail) {
      setSelectedSection(detail);
      setActiveDetailTab("bare_act");
      const existingBm = bookmarks.find(
        (b) => b.act_short_name === actCode && b.section_number === secNumber
      );
      setNoteInput(existingBm?.note || "");
    }
  }

  function handleCopyReference() {
    if (!selectedSection) return;
    const ref = `Section ${selectedSection.section_number}, ${selectedSection.act_code} (${selectedSection.heading})`;
    navigator.clipboard.writeText(ref);
    setCopied(true);
    toast.success("Statutory citation copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }

  function handleToggleBookmark() {
    if (!selectedSection) return;
    const isBookmarked = bookmarks.some(
      (b) =>
        b.act_short_name === selectedSection.act_code &&
        b.section_number === selectedSection.section_number
    );

    if (isBookmarked) {
      removeLocalBookmark(`${selectedSection.act_code}-${selectedSection.section_number}`);
      setBookmarks(getStoredBookmarks());
      toast.success("Bookmark removed.");
    } else {
      saveLocalBookmark({
        section_id: `${selectedSection.act_code}-${selectedSection.section_number}`,
        act_short_name: selectedSection.act_code,
        section_number: selectedSection.section_number,
        section_title: selectedSection.heading,
        note: noteInput.trim() || undefined,
      });
      setBookmarks(getStoredBookmarks());
      toast.success("Section bookmarked with personal notes.");
    }
  }

  function handleToggleLibraryBookmark(volume: LibraryVolume, provisionIndex: number) {
    const provision = volume.key_provisions[provisionIndex];
    if (!provision) return;
    const sectionId = `library:${volume.id}:${provisionIndex}`;
    const existing = bookmarks.find((bookmark) => bookmark.section_id === sectionId);
    if (existing) {
      removeLocalBookmark(sectionId);
      toast.success("Bookmark removed.");
    } else {
      saveLocalBookmark({
        section_id: sectionId,
        act_short_name: `LIBRARY: ${volume.short_name}`,
        section_number: provision.ref,
        section_title: provision.title,
      });
      toast.success("Provision bookmarked.");
    }
    setBookmarks(getStoredBookmarks());
  }

  function handleOpenSavedBookmark(bookmark: StudentBookmark) {
    if (bookmark.section_id.startsWith("library:")) {
      const [, volumeId, provisionIndex] = bookmark.section_id.split(":");
      const folder = domainFolders.find((entry) => entry.volumes.some((volume) => volume.id === volumeId));
      const volume = folder?.volumes.find((entry) => entry.id === volumeId);
      if (folder && volume && provisionIndex !== undefined) {
        setSelectedCriminalFolder(false);
        setSelectedAct(null);
        setSelectedSection(null);
        setSelectedDomainFolder(folder);
        setSelectedVolume(volume);
        setPendingLibraryBookmarkAnchor(`volume-${volume.id}-provision-${provisionIndex}`);
      }
    } else {
      setSelectedCriminalFolder(false);
      setSelectedDomainFolder(null);
      setSelectedVolume(null);
      setSelectedAct(null);
      handleOpenSection(bookmark.act_short_name, bookmark.section_number);
    }
    setShowBookmarksDrawer(false);
  }

  const isCurrentBookmarked = Boolean(
    selectedSection &&
      bookmarks.some(
        (b) =>
          b.act_short_name === selectedSection.act_code &&
          b.section_number === selectedSection.section_number
      )
  );

  return (
    <div className="relative isolate min-h-screen space-y-6 max-w-7xl mx-auto pb-16">
      {/* ══════════════════════════════════════════════════════════════════
          AUTHENTIC LAW LIBRARY BACKGROUND (LEATHER BOOKS & WOODEN SHELVES)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        {/* Ambient library reading lamp glow */}
        <div className="absolute top-[-100px] left-1/3 w-[650px] h-[450px] bg-amber-500/[0.08] blur-[150px] rounded-full" />
        <div className="absolute top-1/2 right-0 w-[550px] h-[550px] bg-purple-900/[0.12] blur-[160px] rounded-full" />
        
        {/* Dark mahogany library book stacks texture */}
        <div
          className="absolute inset-0 opacity-75 mix-blend-screen bg-repeat-y bg-contain"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='360' viewBox='0 0 800 360'%3E%3Cdefs%3E%3ClinearGradient id='shelfWood' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' stop-color='%23190f09'/%3E%3Cstop offset='25%25' stop-color='%232c1b11'/%3E%3Cstop offset='50%25' stop-color='%231f130b'/%3E%3Cstop offset='75%25' stop-color='%23362115'/%3E%3Cstop offset='100%25' stop-color='%23190f09'/%3E%3C/linearGradient%3E%3ClinearGradient id='goldFoil' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23e6c665'/%3E%3Cstop offset='50%25' stop-color='%23d4af37'/%3E%3Cstop offset='100%25' stop-color='%23997715'/%3E%3C/linearGradient%3E%3C/defs%3E%3C!-- Bookshelf Backdrop Row 1 --%3E%3Crect x='0' y='0' width='800' height='160' fill='%230d0805'/%3E%3C!-- Book Spines --%3E%3Crect x='20' y='18' width='36' height='140' rx='2' fill='%234a121a'/%3E%3Crect x='22' y='30' width='32' height='3' fill='url(%23goldFoil)' opacity='0.7'/%3E%3Crect x='22' y='135' width='32' height='3' fill='url(%23goldFoil)' opacity='0.7'/%3E%3Crect x='58' y='12' width='44' height='146' rx='2' fill='%23122238'/%3E%3Crect x='60' y='28' width='40' height='3' fill='url(%23goldFoil)' opacity='0.7'/%3E%3Crect x='104' y='24' width='38' height='134' rx='2' fill='%23122d1d'/%3E%3Crect x='144' y='10' width='50' height='148' rx='2' fill='%2338210e'/%3E%3Crect x='196' y='20' width='34' height='138' rx='2' fill='%23331429'/%3E%3Crect x='232' y='14' width='42' height='144' rx='2' fill='%234a121a'/%3E%3Crect x='276' y='18' width='48' height='140' rx='2' fill='%23122238'/%3E%3Crect x='326' y='22' width='36' height='136' rx='2' fill='%23122d1d'/%3E%3Crect x='364' y='10' width='52' height='148' rx='2' fill='%2338210e'/%3E%3Crect x='418' y='16' width='40' height='142' rx='2' fill='%234a121a'/%3E%3Crect x='460' y='24' width='36' height='134' rx='2' fill='%23122238'/%3E%3Crect x='498' y='12' width='46' height='146' rx='2' fill='%23122d1d'/%3E%3Crect x='546' y='18' width='40' height='140' rx='2' fill='%23331429'/%3E%3Crect x='588' y='14' width='48' height='144' rx='2' fill='%2338210e'/%3E%3Crect x='638' y='20' width='38' height='138' rx='2' fill='%234a121a'/%3E%3Crect x='678' y='10' width='44' height='148' rx='2' fill='%23122238'/%3E%3Crect x='724' y='16' width='56' height='142' rx='2' fill='%23122d1d'/%3E%3C!-- Wooden Shelf Beam 1 --%3E%3Crect x='0' y='158' width='800' height='16' fill='url(%23shelfWood)'/%3E%3Crect x='0' y='158' width='800' height='2' fill='url(%23goldFoil)' opacity='0.5'/%3E%3C!-- Row 2 Books --%3E%3Crect x='25' y='190' width='44' height='150' rx='2' fill='%23122238'/%3E%3Crect x='71' y='182' width='40' height='158' rx='2' fill='%234a121a'/%3E%3Crect x='113' y='194' width='48' height='146' rx='2' fill='%2338210e'/%3E%3Crect x='163' y='186' width='38' height='154' rx='2' fill='%23122d1d'/%3E%3Crect x='203' y='192' width='42' height='148' rx='2' fill='%23331429'/%3E%3Crect x='247' y='180' width='50' height='160' rx='2' fill='%234a121a'/%3E%3Crect x='299' y='188' width='40' height='152' rx='2' fill='%23122238'/%3E%3Crect x='341' y='194' width='36' height='146' rx='2' fill='%23122d1d'/%3E%3Crect x='379' y='184' width='48' height='156' rx='2' fill='%2338210e'/%3E%3Crect x='429' y='190' width='44' height='150' rx='2' fill='%234a121a'/%3E%3Crect x='475' y='182' width='38' height='158' rx='2' fill='%23122238'/%3E%3Crect x='515' y='192' width='46' height='148' rx='2' fill='%23122d1d'/%3E%3Crect x='563' y='186' width='40' height='154' rx='2' fill='%23331429'/%3E%3Crect x='605' y='188' width='44' height='152' rx='2' fill='%2338210e'/%3E%3Crect x='651' y='180' width='46' height='160' rx='2' fill='%234a121a'/%3E%3Crect x='699' y='192' width='40' height='148' rx='2' fill='%23122238'/%3E%3Crect x='741' y='184' width='42' height='156' rx='2' fill='%23122d1d'/%3E%3C!-- Wooden Shelf Beam 2 --%3E%3Crect x='0' y='340' width='800' height='16' fill='url(%23shelfWood)'/%3E%3Crect x='0' y='340' width='800' height='2' fill='url(%23goldFoil)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Top Banner / Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-5 backdrop-blur-md bg-black/40 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-md">
              <Library className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-wide">
              Legal Library
            </h1>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase font-semibold">
              16 Legal Domains
            </span>
          </div>
          <p className="text-xs text-neutral-300 mt-1 max-w-2xl">
            Browse all 16 subject folders in one unified library — Criminal Law (13 Core &amp; Special Statutes) alongside Constitutional, Civil, Administrative, Tax, IP, Banking/IBC, Cyber, and International Law.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowBookmarksDrawer(!showBookmarksDrawer)}
            className="apple-glass-pill px-3.5 py-1.5 text-xs text-neutral-200 hover:text-white flex items-center gap-2 cursor-pointer border-amber-500/30 bg-black/50"
          >
            <Bookmark className="h-3.5 w-3.5 text-amber-400" />
            <span>Saved Provisions ({bookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 h-4 w-4 text-amber-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search Acts, section numbers, or legal offences (e.g. 'BNS 303', 'undertrial bail', 'electronic evidence', 'POCSO 4')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-24 py-3 text-xs md:text-sm text-white placeholder-neutral-400 bg-black/60 backdrop-blur-xl hover:bg-black/75 focus:bg-black/80 border border-amber-500/30 focus:border-amber-400 rounded-2xl shadow-xl transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 text-xs font-mono text-neutral-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Live Search Dropdown */}
        {searchResults.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-[#120f18]/95 backdrop-blur-2xl border border-amber-500/30 rounded-2xl shadow-2xl p-2 z-50 max-h-96 overflow-y-auto space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-300 border-b border-white/10 flex items-center justify-between">
              <span>Matching Provisions & Legislation</span>
              <span>{searchResults.length} results</span>
            </div>
            {searchResults.map((res, i) => (
              <div
                key={i}
                onClick={() => {
                  if (res.type === "act") {
                    const act = SEED_ACTS.find((a) => a.id === res.id);
                    if (act) {
                      setSelectedAct(act);
                      setSelectedSection(null);
                    }
                  } else {
                    const [actCode, sec] = res.id.split("-");
                    handleOpenSection(actCode, sec);
                  }
                  setSearchQuery("");
                }}
                className="p-2.5 rounded-xl hover:bg-white/[0.08] cursor-pointer transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {res.badge}
                    </span>
                    <p className="text-xs font-semibold text-white group-hover:text-amber-300 truncate">
                      {res.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                    {res.subtitle}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-neutral-500 group-hover:text-white shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bookmarks Drawer Overlay */}
      {showBookmarksDrawer && (
        <div className="apple-glass-card border-amber-500/40 p-5 space-y-4 bg-black/75 backdrop-blur-2xl shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Your Bookmarked Provisions & Notes</h3>
            </div>
            <button
              onClick={() => setShowBookmarksDrawer(false)}
              className="text-xs font-mono text-neutral-400 hover:text-white"
            >
              Close ✕
            </button>
          </div>
          {bookmarks.length === 0 ? (
            <p className="text-xs text-neutral-400 py-4 text-center">
              No saved items yet. Bookmark a Criminal Law section or any provision inside a legal book to save it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto">
              {bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  onClick={() => handleOpenSavedBookmark(bm)}
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">
                      {bm.act_short_name} Sec. {bm.section_number}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeLocalBookmark(bm.id);
                        setBookmarks(getStoredBookmarks());
                      }}
                      className="text-[10px] text-rose-400 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                  <p className="text-[11px] text-neutral-300 line-clamp-1">{bm.section_title || "Statutory Provision"}</p>
                  {bm.note && (
                    <p className="text-[10px] font-mono text-amber-300 bg-amber-950/40 p-1.5 rounded border border-amber-500/20 line-clamp-2">
                      Note: {bm.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main View Router: Section Detail OR Whole Act Overview OR Library Catalog */}
      {selectedSection ? (
        /* ══════════════════════════════════════════════════════════════════
           VIEW 1: FULL SECTION DETAILS (5 TABS)
           ══════════════════════════════════════════════════════════════════ */
        <div className="apple-glass-card border-amber-500/30 bg-black/70 backdrop-blur-2xl p-6 md:p-8 space-y-6 shadow-2xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedSection(null)}
                className="text-xs font-mono text-amber-300 hover:text-white flex items-center gap-1.5 mb-2 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to whole {selectedSection.act_code} Act</span>
              </button>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                  {selectedSection.act_code}
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">
                  Section {selectedSection.section_number}: {selectedSection.heading}
                </h2>
              </div>
              <p className="text-xs text-neutral-400 font-mono">
                {selectedSection.chapter || "Statutory Code Chapter"}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyReference}
                className="apple-glass-pill px-3 py-1.5 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer border-amber-500/30"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy Citation"}</span>
              </button>
              <button
                onClick={handleToggleBookmark}
                className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-all ${
                  isCurrentBookmarked
                    ? "bg-amber-500 text-black font-semibold border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-white/20"
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>{isCurrentBookmarked ? "Bookmarked" : "Bookmark"}</span>
              </button>
            </div>
          </div>

          {/* 5 Section Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-1 text-xs">
            {[
              { id: "bare_act", label: "Bare Act Text", icon: FileText },
              { id: "explanation", label: "Simple Explanation", icon: Sparkles },
              { id: "ingredients", label: "Essential Ingredients", icon: Layers },
              { id: "caselaw", label: `Case Laws (${selectedSection.case_laws.length})`, icon: Landmark },
              { id: "related", label: "Related Sections", icon: Scale },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeDetailTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveDetailTab(t.id as LibraryTab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-xl font-medium transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? "text-white border-b-2 border-amber-400 bg-white/[0.08]"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.02]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-amber-300" : "text-neutral-400"}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="pt-2">
            {activeDetailTab === "bare_act" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-300 bg-black/40 p-3 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    {selectedSection.is_official_gazette ? <ShieldCheck className="h-4 w-4 text-emerald-400" /> : <FileText className="h-4 w-4 text-amber-300" />}
                    <span className={selectedSection.is_official_gazette ? "text-emerald-300 font-semibold" : "text-amber-200 font-semibold"}>
                      {selectedSection.is_official_gazette ? "Official Gazette Statutory Record" : "Section index · official text linked"}
                    </span>
                  </div>
                  {selectedSection.source_url && (
                    <a
                      href={resolveIndiaCodeSourceUrl(selectedSection.source_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:underline flex items-center gap-1 font-mono"
                    >
                      <span>India Code Portal</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div
                  className="p-6 md:p-8 rounded-2xl bg-[#08070b] border border-amber-500/30 text-base md:text-lg text-amber-50 leading-relaxed whitespace-pre-wrap select-text shadow-inner tracking-normal font-['Times_New_Roman',_Times,_serif]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {selectedSection.bare_act_text}
                </div>
              </div>
            )}

            {activeDetailTab === "explanation" && (
              <div className="space-y-4">
                <div className="bg-purple-950/30 border border-purple-500/30 p-3 rounded-xl flex items-center gap-2.5 text-xs text-purple-300">
                  <Sparkles className="h-4 w-4 shrink-0 text-purple-400" />
                  <span>
                    TRANA AI Plain Explanation — synthesizes statutory language into practical academic concepts for law scholars.
                  </span>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-sm md:text-base text-neutral-200 leading-relaxed space-y-3 font-sans">
                  <p>{selectedSection.simple_explanation}</p>
                  {selectedSection.punishment && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <h4 className="text-xs uppercase font-mono tracking-wider text-amber-300 font-bold mb-1">
                        Statutory Punishment / Legal Consequence:
                      </h4>
                      <p className="text-xs md:text-sm text-neutral-300 font-mono">
                        {selectedSection.punishment}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeDetailTab === "ingredients" && (
              <div className="space-y-4">
                <div className="text-xs text-neutral-300">
                  To establish liability or procedural compliance under this provision, the following ingredients must be established:
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedSection.ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3 text-xs md:text-sm text-neutral-200"
                    >
                      <span className="h-5 w-5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                        {i + 1}
                      </span>
                      <p className="leading-relaxed">{ing}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeDetailTab === "caselaw" && (
              <div className="space-y-4">
                {selectedSection.case_laws.length === 0 ? (
                  <p className="text-xs text-neutral-400 py-6 text-center">
                    No connected landmark rulings tagged for this section yet. Additional High Court and Supreme Court precedents are indexed continuously.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedSection.case_laws.map((j) => (
                      <div
                        key={j.id}
                        className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-amber-400/30 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                            <span>{j.case_name}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                              {j.court}
                            </span>
                          </h4>
                          <span className="text-xs font-mono text-amber-300">{j.citation}</span>
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                          {j.key_principle}
                        </p>
                        {j.full_url && (
                          <div className="pt-1">
                            <a
                              href={j.full_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-mono text-amber-400 hover:underline flex items-center gap-1"
                            >
                              <span>View Full Judgment on Indian Kanoon</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeDetailTab === "related" && (
              <div className="space-y-4">
                <div className="text-xs text-neutral-400">
                  Cross-references between old codes (IPC/CrPC/IEA) and the newly enacted 2023 criminal statutes:
                </div>
                {selectedSection.related_provisions.length === 0 ? (
                  <p className="text-xs text-neutral-400 py-6 text-center">
                    No direct statutory mappings mapped for this section. Check the Law Converters tab for comprehensive concordance tables.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedSection.related_provisions.map((rel, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1"
                      >
                        <span className="text-xs font-bold text-white">
                          {rel.act} Section {rel.section}
                        </span>
                        <p className="text-xs text-neutral-300">{rel.relationship}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Personal Note Box */}
          <div className="mt-6 pt-5 border-t border-white/10 space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-amber-300">
              Personal Study Note / Case References:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add your personal notes for this section..."
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="flex-1 apple-glass-input px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 rounded-xl"
              />
              <button
                onClick={handleToggleBookmark}
                className="bg-amber-400 hover:bg-amber-300 text-black px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-md"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      ) : selectedAct ? (
        /* ══════════════════════════════════════════════════════════════════
           VIEW 2: WHOLE ACT VIEW (ENTIRE ACT PROPERLY DISPLAYED)
           ══════════════════════════════════════════════════════════════════ */
        <div className="space-y-6">
          {/* Act Grand Header */}
          <div className="apple-glass-card border-amber-500/30 bg-black/75 backdrop-blur-2xl p-6 md:p-8 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedAct(null)}
                className="text-xs font-mono text-amber-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to all legislation catalog</span>
              </button>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                  {actSections.length} Total Sections
                </span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                    {selectedAct.short_name}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border uppercase font-bold ${
                      selectedAct.status === "active"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    }`}
                  >
                    {selectedAct.status === "active" ? "In Force • Law of the Land" : "Repealed / Historic Law"}
                  </span>
                  {selectedAct.commencement_date && (
                    <span className="text-[10px] font-mono text-neutral-400">
                      Commenced: {selectedAct.commencement_date}
                    </span>
                  )}
                </div>

                <h2 className="font-display text-2xl md:text-4xl font-bold text-white mt-2 tracking-wide font-serif">
                  {selectedAct.full_name}
                </h2>
                <p className="text-xs md:text-sm text-neutral-300 mt-2 max-w-4xl leading-relaxed">
                  {selectedAct.description}
                </p>
              </div>

              {selectedAct.official_url && (
                <a
                  href={resolveIndiaCodeSourceUrl(selectedAct.official_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill px-4 py-2 text-xs text-amber-300 hover:text-white flex items-center gap-2 shrink-0 self-start md:self-auto border-amber-500/30 bg-black/60 shadow-lg"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>India Code Gazette Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Chapters Table of Contents */}
            {selectedAct.chapters && selectedAct.chapters.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Table of Contents • Chapter Arrangement:</span>
                  </h4>
                  <span className="text-[11px] font-mono text-neutral-400">
                    Click chapter to filter sections
                  </span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 text-xs">
                  <button
                    onClick={() => setSelectedChapterFilter("all")}
                    className={`px-3 py-1.5 rounded-xl font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                      selectedChapterFilter === "all"
                        ? "bg-amber-400 text-black font-bold shadow-md"
                        : "bg-white/[0.04] text-neutral-300 hover:bg-white/[0.08] border border-white/10"
                    }`}
                  >
                    All Chapters ({actSections.length})
                  </button>
                  {selectedAct.chapters.map((ch, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedChapterFilter(ch.number)}
                      className={`px-3 py-1.5 rounded-xl font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                        selectedChapterFilter === ch.number
                          ? "bg-amber-400 text-black font-bold shadow-md"
                          : "bg-white/[0.04] text-neutral-300 hover:bg-white/[0.08] border border-white/10"
                      }`}
                    >
                      <span className="font-bold">Ch. {ch.number}:</span>
                      <span className="truncate max-w-[120px]">{ch.title}</span>
                      <span className="text-[10px] opacity-70">({ch.range})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search within Act & View Mode Switcher */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 apple-glass-card border-white/15 p-3.5 bg-black/60 backdrop-blur-xl">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-amber-400 pointer-events-none" />
              <input
                type="text"
                placeholder={`Search inside ${selectedAct.short_name} by section number, title, or offence (e.g. '303', 'theft', 'bail')...`}
                value={actSearchQuery}
                onChange={(e) => setActSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-xs text-white placeholder-neutral-400 bg-white/[0.04] border border-white/15 focus:border-amber-400 rounded-xl outline-none"
              />
              {actSearchQuery && (
                <button
                  onClick={() => setActSearchQuery("")}
                  className="absolute right-3 text-xs text-neutral-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <span className="text-xs font-mono text-neutral-400 mr-1">
                Showing {filteredActSections.length} sections
              </span>
              <button
                onClick={() => setReaderMode("grid")}
                className={`p-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer ${
                  readerMode === "grid"
                    ? "bg-amber-400 text-black font-bold"
                    : "apple-glass-pill text-neutral-300"
                }`}
                title="Grid Card View"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Grid View</span>
              </button>
              <button
                onClick={() => setReaderMode("reader")}
                className={`p-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer ${
                  readerMode === "reader"
                    ? "bg-amber-400 text-black font-bold"
                    : "apple-glass-pill text-neutral-300"
                }`}
                title="Continuous Bare Act Reader"
              >
                <AlignLeft className="h-3.5 w-3.5" />
                <span>Continuous Reader</span>
              </button>
            </div>
          </div>

          {/* Sections Rendering */}
          {loadingSections ? (
            <div className="text-center py-16 text-xs text-amber-300 font-mono bg-black/60 rounded-2xl border border-amber-500/20">
              <Sparkles className="h-5 w-5 animate-spin mx-auto mb-2 text-amber-400" />
              <span>Loading complete statutory text from Gazette corpus...</span>
            </div>
          ) : filteredActSections.length === 0 ? (
            <div className="text-center py-16 text-xs text-neutral-400 bg-black/60 rounded-2xl border border-white/10 space-y-2">
              <p>No sections match "{actSearchQuery}" in {selectedAct.short_name}.</p>
              <button
                onClick={() => {
                  setActSearchQuery("");
                  setSelectedChapterFilter("all");
                }}
                className="text-amber-400 underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : readerMode === "grid" ? (
            /* Grid View of Sections */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredActSections.map((sec, idx) => (
                <div
                  key={idx}
                  onClick={() => handleOpenSection(selectedAct.code, sec.section)}
                  style={{ contentVisibility: "auto", containIntrinsicSize: "auto 168px" }}
                  className="p-4 rounded-2xl bg-[#100e16] hover:bg-[#181424] border border-white/10 hover:border-amber-400/60 cursor-pointer transition-colors duration-150 space-y-2 group flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Sec. {sec.section}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400 group-hover:text-amber-300 flex items-center gap-1">
                        <span>{sec.has_exact_text ? "Text" : "Index"}</span>
                        <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                      {sec.heading}
                    </h4>

                    <p
                      className="text-xs md:text-sm text-neutral-200 line-clamp-3 leading-relaxed font-['Times_New_Roman',_Times,_serif]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      {sec.snippet}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                    <span>{selectedAct.short_name}</span>
                    <span className={`${sec.has_exact_text ? "text-emerald-400" : "text-amber-300"} flex items-center gap-1`}>
                      {sec.has_exact_text ? <ShieldCheck className="h-3 w-3" /> : <ExternalLink className="h-3 w-3" />}
                      <span>{sec.has_exact_text ? "Verified text" : "Official source"}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Continuous Reader Mode (Reads entire Bare Act like a book - GPU lightweight) */
            <div className="rounded-3xl border border-amber-500/20 bg-black/85 p-6 md:p-10 space-y-8 divide-y divide-white/10 max-w-4xl mx-auto shadow-xl">
              <div className="text-center pb-6 space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-300 font-bold block">
                  {actSections.every((section) => section.has_exact_text) ? "Official Gazette Bare Act Reader" : "Bare Act Section Index"}
                </span>
                <h3 className="font-display text-2xl font-bold text-white font-serif">
                  {selectedAct.full_name}
                </h3>
                <p className="text-xs text-neutral-400 font-mono">
                  {actSections.every((section) => section.has_exact_text) ? "Continuous Statutory Provisions Text" : "Section numbers are listed here; use the official Act link for verified wording."}
                </p>
              </div>

              {filteredActSections.map((sec, idx) => (
                <div
                  key={idx}
                  style={{ contentVisibility: "auto", containIntrinsicSize: "auto 180px" }}
                  className="pt-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Section {sec.section}
                      </span>
                      <h4
                        className="text-sm md:text-base font-bold text-white font-['Times_New_Roman',_Times,_serif]"
                        style={{ fontFamily: "'Times New Roman', Times, serif" }}
                      >
                        {sec.heading}
                      </h4>
                    </div>
                    <button
                      onClick={() => handleOpenSection(selectedAct.code, sec.section)}
                      className="rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 px-2.5 py-1 text-[11px] text-amber-300 hover:text-white flex items-center gap-1 cursor-pointer transition-colors duration-150"
                    >
                      <span>5-Tab Breakdown</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                  <div
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/5 text-sm md:text-base text-neutral-100 leading-relaxed whitespace-pre-wrap select-text font-['Times_New_Roman',_Times,_serif]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    {sec.snippet}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : selectedDomainFolder ? (
        /* ══════════════════════════════════════════════════════════════════
           VIEW 2B: SEPARATE NON-CRIMINAL DOMAIN FOLDER READER
           ══════════════════════════════════════════════════════════════════ */
        (() => {
          const fStyle = FOLDER_ACCENT_STYLES[selectedDomainFolder.accent] || FOLDER_ACCENT_STYLES["purple"]!;
          return (
        <div className="space-y-6">
          <div className="apple-glass-card border-white/15 bg-black/75 backdrop-blur-2xl p-6 md:p-8 space-y-5 shadow-2xl relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 ${fStyle.topBar}`} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedDomainFolder(null);
                  setSelectedVolume(null);
                }}
                className="text-xs font-mono text-amber-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Legal Library Folders</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={resolveIndiaCodeSourceUrl(selectedDomainFolder.source_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill px-3.5 py-1.5 text-xs text-emerald-300 hover:text-white border-emerald-500/30 flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Source: {selectedDomainFolder.source_label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <Link
                  to="/student/study"
                  search={{ domain: selectedDomainFolder.domain_id }}
                  className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Practice in Study Centre</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex items-center gap-2.5">
                <FolderOpen className="h-5 w-5 text-amber-300" />
                <span className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border font-bold ${fStyle.badge}`}>
                  {selectedDomainFolder.volumes.length}{" "}
                  {selectedDomainFolder.volumes.length === 1 ? "Volume" : "Volumes"}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white font-serif">
                {selectedDomainFolder.folder_title}
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 max-w-3xl leading-relaxed">
                {selectedDomainFolder.description}
              </p>
            </div>

            {/* Volume Selector Cards Inside Folder */}
            <div id="volume-shelf" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 pt-2">
              {selectedDomainFolder.volumes.map((vol) => {
                const isSelected = selectedVolume?.id === vol.id;
                return (
                  <button
                    key={vol.id}
                    type="button"
                    onClick={() => {
                      setSelectedVolume(vol);
                      window.requestAnimationFrame(() => {
                        document.getElementById("selected-volume-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      });
                    }}
                    className={`text-left relative min-h-[240px] rounded-r-2xl rounded-l-md border p-5 pl-8 transition-all cursor-pointer overflow-hidden shadow-[0_12px_26px_rgba(0,0,0,0.45)] hover:-translate-y-1 ${
                      isSelected
                        ? "bg-gradient-to-br from-[#35231a] via-[#21150f] to-[#130d0a] border-amber-300 shadow-[0_10px_28px_rgba(245,158,11,0.2)]"
                        : "bg-gradient-to-br from-[#24202a] via-[#17151d] to-[#0d0c11] border-white/15 hover:border-purple-400/60"
                    }`}
                  >
                    <span className={`absolute inset-y-0 left-0 w-2.5 ${fStyle.topBar}`} />
                    <span className="absolute inset-y-2 left-3 w-px bg-white/20" />
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/80">Volume {String(selectedDomainFolder.volumes.indexOf(vol) + 1).padStart(2, "0")}</span>
                        <span className="text-[10px] font-mono text-emerald-300">{vol.status}</span>
                      </div>
                      <div className="space-y-2">
                        <BookOpen className={`h-5 w-5 ${fStyle.cta}`} />
                        <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">{vol.short_name}</span>
                        <h3 className="font-serif text-base md:text-lg font-bold leading-snug text-white">{vol.full_name}</h3>
                        <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed">{vol.summary}</p>
                      </div>
                      <span className="flex items-center gap-1.5 border-t border-white/10 pt-3 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-200">
                        {isSelected ? "Reading this volume" : "Open volume"}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            {!selectedVolume && (
              <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-amber-500/25 bg-black/20 px-5 py-8 text-center">
                <BookOpen className="h-5 w-5 text-amber-300" />
                <p className="text-sm font-serif text-white">Choose a volume to open the book</p>
                <p className="text-xs text-neutral-400">Your volume shelf is ready above.</p>
              </div>
            )}
          </div>

          {/* Selected Volume Provisions Reader */}
          {selectedVolume && (
            <div id="selected-volume-reader" className="scroll-mt-5 apple-glass-card border-amber-500/30 bg-black/80 p-6 md:p-8 space-y-5 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVolume(null);
                      window.requestAnimationFrame(() => {
                        document.getElementById("volume-shelf")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      });
                    }}
                    className="mb-2 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-300 hover:text-white"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>Back to volumes</span>
                  </button>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300 font-bold">
                    TRANA Legal Library · {selectedVolume.short_name} · {selectedVolume.year}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white mt-1">
                    {selectedVolume.full_name}
                  </h3>
                </div>
                <a
                  href={resolveIndiaCodeSourceUrl(selectedVolume.official_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill px-3.5 py-1.5 text-xs text-amber-300 hover:text-white border-amber-500/30 flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <span>Official Portal Text</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.09] to-transparent p-5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300">Reader’s preface</span>
                  <p className="mt-2 text-sm leading-7 text-neutral-200">{selectedVolume.summary}</p>
                </div>
                <nav aria-label={`${selectedVolume.short_name} contents`} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300">Contents</span>
                  <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {selectedVolume.key_provisions.map((prov, index) => (
                      <li key={`${prov.ref}-${index}`}>
                        <a href={`#volume-${selectedVolume.id}-provision-${index}`} className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-xs text-neutral-300 hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                          <span className="font-mono text-amber-300">{String(index + 1).padStart(2, "0")}</span>
                          <span>{prov.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </section>

              <div className="space-y-4">
                {selectedVolume.key_provisions.map((prov, pIdx) => (
                  <div
                    id={`volume-${selectedVolume.id}-provision-${pIdx}`}
                    key={`${prov.ref}-${pIdx}`}
                    className="scroll-mt-24 p-5 md:p-6 rounded-r-2xl rounded-l-md bg-[#f5f0e6] border border-[#d6c9b2] border-l-[5px] border-l-amber-700/70 space-y-3 shadow-[0_8px_22px_rgba(0,0,0,0.28)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-[#e8deca] text-[#70430e] border border-[#d2c2a4]">
                          {prov.ref}
                        </span>
                        <h4 className="text-sm md:text-base font-bold text-[#2a2118]">
                          {prov.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            `${prov.ref}, ${selectedVolume.short_name}: ${prov.text}`
                          );
                          toast.success("Provision copied to clipboard!");
                        }}
                        className="apple-glass-pill px-2.5 py-1 text-[11px] text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={bookmarks.some((bookmark) => bookmark.section_id === `library:${selectedVolume.id}:${pIdx}`)}
                        onClick={() => handleToggleLibraryBookmark(selectedVolume, pIdx)}
                        className="apple-glass-pill px-2.5 py-1 text-[11px] text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer border-[#d2c2a4] bg-[#eee4d2]"
                      >
                        <Bookmark className="h-3 w-3" />
                        <span>{bookmarks.some((bookmark) => bookmark.section_id === `library:${selectedVolume.id}:${pIdx}`) ? "Saved" : "Bookmark"}</span>
                      </button>
                    </div>
                    <p
                      className="text-sm md:text-base text-[#493c2d] leading-7 font-['Times_New_Roman',_Times,_serif]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      {prov.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
          );
        })()
      ) : selectedCriminalFolder ? (
        /* ══════════════════════════════════════════════════════════════════
           VIEW 2A: CRIMINAL LAW FOLDER READER (13 STATUTES)
           ══════════════════════════════════════════════════════════════════ */
        <div className="space-y-8">
          <div className="apple-glass-card border-amber-500/40 bg-black/75 backdrop-blur-2xl p-6 md:p-8 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-400" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCriminalFolder(false)}
                className="text-xs font-mono text-amber-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Legal Library Folders</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://indiacode.gov.in/server/api/core/bitstreams/8007a80e-259b-429d-9ca4-1a2f474b5000/content"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill px-3.5 py-1.5 text-xs text-emerald-300 hover:text-white border-emerald-500/30 flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Source: India Code — BNS 2023 Act</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <Link
                  to="/student/study"
                  search={{ domain: "criminal-law" }}
                  className="bg-amber-400 hover:bg-amber-300 text-black px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Practice in Study Centre</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex items-center gap-2.5">
                <FolderOpen className="h-5 w-5 text-amber-300" />
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40 font-bold">
                  13 Criminal Statutes
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white font-serif">
                Criminal Law
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 max-w-3xl leading-relaxed">
                Complete Gazette Bare Act corpus across Core Criminal Codes (BNS 2023, BNSS 2023, BSA 2023, IPC 1860, CrPC 1973, IEA 1872) and Special Criminal Legislation (POCSO, NDPS, SC/ST, Juvenile Justice, IT, PMLA, Arms).
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs pt-1">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full font-medium transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-amber-400 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-amber-500/20 bg-black/60"
                }`}
              >
                All Criminal Volumes (13 Acts)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("core_criminal")}
                className={`px-4 py-2 rounded-full font-medium transition-all cursor-pointer ${
                  selectedCategory === "core_criminal"
                    ? "bg-amber-400 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-amber-500/20 bg-black/60"
                }`}
              >
                Core Criminal Laws (6 Acts)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("special_criminal")}
                className={`px-4 py-2 rounded-full font-medium transition-all cursor-pointer ${
                  selectedCategory === "special_criminal"
                    ? "bg-amber-400 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "apple-glass-pill text-neutral-300 hover:text-white border-amber-500/20 bg-black/60"
                }`}
              >
                Special Criminal Laws (7 Acts)
              </button>
            </div>
          </div>

          {/* Grid of Leather-Bound Criminal Books */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white tracking-wide uppercase font-mono">
                  Official Criminal Treatises &amp; Codes
                </h3>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                Click any volume to inspect the entire Act
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredActs.map((act) => {
                const isBNS = act.code === "BNS";
                const isBNSS = act.code === "BNSS";
                const isBSA = act.code === "BSA";
                const isRepealed = act.status === "repealed";

                const leatherStyle = isBNS
                  ? "from-[#2e0e13] via-[#1a0a0d] to-[#0d0507] border-rose-900/60"
                  : isBNSS
                  ? "from-[#0c182a] via-[#09111c] to-[#050a10] border-blue-900/60"
                  : isBSA
                  ? "from-[#0d2417] via-[#08170e] to-[#040d07] border-emerald-900/60"
                  : isRepealed
                  ? "from-[#26170d] via-[#1a1009] to-[#0e0804] border-amber-900/60"
                  : "from-[#23132a] via-[#160b1b] to-[#0d0710] border-purple-900/60";

                return (
                  <button
                    type="button"
                    key={act.id}
                    onClick={() => setSelectedAct(act)}
                    aria-label={`Open ${act.short_name} act book`}
                    className={`relative min-h-[300px] text-left rounded-r-2xl rounded-l-md bg-gradient-to-br ${leatherStyle} border hover:border-amber-400/80 p-6 pl-9 flex flex-col justify-between gap-4 transition-all duration-300 cursor-pointer group shadow-[0_10px_25px_rgba(0,0,0,0.85)] hover:shadow-[0_15px_35px_rgba(245,158,11,0.2)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 overflow-hidden select-none`}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-b from-amber-600 via-amber-400 to-amber-800 opacity-95 shadow-md" />
                    <div className="absolute left-3 top-2 bottom-2 w-px bg-white/20" />
                    <div className="absolute top-0 right-7 w-3.5 h-7 bg-red-600 shadow-md rounded-b" />

                    <div className="pl-3 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-black/60 text-amber-300 border border-amber-500/40 shadow-sm">
                          {act.short_name}
                        </span>
                        <span
                          className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                            act.status === "active"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {act.status === "active" ? "In Force" : "Repealed"}
                        </span>
                      </div>

                      <h3 className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {act.full_name}
                      </h3>

                      <p className="text-[11px] text-neutral-300 line-clamp-3 leading-relaxed font-sans">
                        {act.description}
                      </p>
                    </div>

                    <div className="pl-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
                      <span>Enacted {act.year}</span>
                      <span className="text-amber-300 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                        <span>Open Whole Act</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="h-4 rounded-full bg-gradient-to-r from-[#1f130b] via-[#3a2214] to-[#1f130b] border-t-2 border-amber-500/40 shadow-[0_8px_20px_rgba(0,0,0,0.9)] mt-2" />
          </div>

          {/* Criminal Psychology is a study subject, not a statute volume. */}
          <section className="apple-glass-card border-amber-500/30 bg-gradient-to-br from-[#21150d]/95 via-[#100d0b]/95 to-black/90 backdrop-blur-2xl p-5 md:p-7 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 shrink-0 rounded-lg border border-amber-400/35 bg-amber-500/10 flex items-center justify-center text-amber-300">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300">Study topic · not an Act</span>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-white mt-1">Criminal Psychology</h3>
                  <p className="text-xs md:text-sm text-neutral-300 mt-1 max-w-3xl">A study guide to psychological evidence and behaviour in criminal proceedings. Use qualified expert evidence and the applicable statutes; this material is not a diagnostic or legal determination.</p>
                </div>
              </div>
              <span className="self-start rounded-full border border-amber-400/30 bg-black/30 px-3 py-1 text-[10px] font-mono text-amber-200">5 study modules</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { title: "Mental state and criminal responsibility", body: "Study how intention, knowledge, motive, capacity, and legal defences are distinguished. A psychological condition alone does not establish or negate criminal responsibility." },
                { title: "Witness memory and testimony", body: "Review perception, memory, stress, delay, suggestibility, and identification risks. Assess testimony against the record and applicable evidence rules; avoid treating demeanour as a truth test." },
                { title: "Children and vulnerable witnesses", body: "Examine trauma-informed interviewing, safeguards, support persons, and child-friendly procedure alongside the POCSO Act and other applicable protections." },
                { title: "Forensic psychological assessment", body: "Understand referral questions, assessment limits, informed methods, impartiality, and how expert opinions are tested in court. Diagnosis is not proof of guilt." },
                { title: "Interviewing and investigative bias", body: "Learn about open-ended interviewing, contamination risks, confirmation bias, and record preservation when evaluating investigation quality." },
              ].map((module, index) => (
                <article key={module.title} className="rounded-xl border border-white/10 bg-black/35 p-4 space-y-2">
                  <span className="text-[10px] font-mono text-amber-300">MODULE {String(index + 1).padStart(2, "0")}</span>
                  <h4 className="text-sm font-semibold text-white">{module.title}</h4>
                  <p className="text-xs leading-relaxed text-neutral-300">{module.body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Popular Criminal Provisions */}
          <div className="apple-glass-card border-amber-500/25 bg-black/65 backdrop-blur-2xl p-5 md:p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">Popular Criminal Statutory Provisions</h3>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                Frequently Examined in Moot Courts &amp; Academics
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {POPULAR_SECTIONS.map((sec, i) => (
                <div
                  key={i}
                  onClick={() => handleOpenSection(sec.act_code, sec.section)}
                  className="p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all space-y-1.5 group shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-amber-300 font-mono">
                      {sec.act_code} Sec. {sec.section}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                      {sec.category}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 line-clamp-1">{sec.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ══════════════════════════════════════════════════════════════════
           VIEW 3: UNIFIED LIVELY LAW LIBRARY FOLDERS (ALL 16 FOLDERS IN SAME MANNER)
           ══════════════════════════════════════════════════════════════════ */
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-white">
                Law Library Folders
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Criminal Law and 15 legal subjects organized uniformly by folder — open any folder to read statutes, key provisions, and official portals.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-300 font-semibold shrink-0">
              {1 + domainFolders.length} Folders
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Folder 1: Criminal Law (Displayed in identical manner to all other folders) */}
            {(() => {
              const crimStyle = FOLDER_ACCENT_STYLES["amber"]!;
              return (
                <button
                  type="button"
                  onClick={() => setSelectedCriminalFolder(true)}
                  aria-label="Open Criminal Law book"
                  className={`group relative min-h-[330px] rounded-r-2xl rounded-l-md border p-5 pl-8 text-left flex flex-col justify-between gap-5 transition-all duration-300 cursor-pointer shadow-[0_14px_32px_rgba(0,0,0,0.55)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 overflow-hidden ${crimStyle.card}`}
                >
                  <span className={`absolute inset-y-0 left-0 w-2.5 ${crimStyle.topBar}`} />
                  <span className="absolute inset-y-2 left-3 w-px bg-white/25" />
                  <span className="absolute right-0 top-0 h-20 w-20 rounded-bl-full border-b border-l border-white/10 bg-white/[0.025]" />
                    <span
                      aria-hidden="true"
                      className="absolute right-7 top-0 h-14 w-4 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-md"
                      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)" }}
                    />
                    <span aria-hidden="true" className="absolute inset-2 rounded-r-xl rounded-l border border-white/[0.08] pointer-events-none" />

                  <div className="relative flex flex-1 flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-300">Trana · Law Library</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${crimStyle.badge}`}
                      >
                        13 Volumes
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className={`h-11 w-11 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform ${crimStyle.iconBox}`}>
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="max-w-[18rem] font-serif text-xl md:text-2xl font-bold leading-tight text-white transition-colors">
                        Criminal Law
                      </h3>
                      <p className="text-xs md:text-sm text-neutral-200 leading-relaxed font-light line-clamp-3">
                        Core Criminal Codes (BNS 2023, BNSS 2023, BSA 2023, IPC, CrPC, IEA) and Special Acts (POCSO, NDPS, SC/ST, JJ, IT, PMLA, Arms).
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {["BNS 2023", "BNSS 2023", "BSA 2023", "+10 Acts"].map((chip, idx) => (
                          <span key={idx} className={`text-[10px] font-mono px-2 py-0.5 rounded border ${crimStyle.chip}`}>
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-[10px] text-emerald-300 truncate max-w-[165px]">
                      Gazette of India / India Code
                    </span>
                    <span className={`font-bold flex items-center gap-1 shrink-0 uppercase tracking-wider ${crimStyle.cta}`}>
                      <span>Read book</span>
                      <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              );
            })()}

            {/* Remaining 15 Domain Folders (Lively varied jewel-tone accents, clean normal names) */}
            {domainFolders.map((folder) => {
              const fStyle =
                FOLDER_ACCENT_STYLES[folder.accent] ||
                FOLDER_ACCENT_STYLES["purple"]!;
              return (
                <button
                  type="button"
                  key={folder.domain_id}
                  onClick={() => {
                    setSelectedDomainFolder(folder);
                    setSelectedVolume(null);
                  }}
                  aria-label={`Open ${folder.folder_title} book`}
                  className={`group relative min-h-[330px] rounded-r-2xl rounded-l-md border p-5 pl-8 text-left flex flex-col justify-between gap-5 transition-all duration-300 cursor-pointer shadow-[0_14px_32px_rgba(0,0,0,0.55)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 overflow-hidden ${fStyle.card}`}
                >
                  <span className={`absolute inset-y-0 left-0 w-2.5 ${fStyle.topBar}`} />
                  <span className="absolute inset-y-2 left-3 w-px bg-white/25" />
                  <span className="absolute right-0 top-0 h-20 w-20 rounded-bl-full border-b border-l border-white/10 bg-white/[0.025]" />
                    <span
                      aria-hidden="true"
                      className={`absolute right-7 top-0 h-14 w-4 ${fStyle.topBar} shadow-md`}
                      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)" }}
                    />
                    <span aria-hidden="true" className="absolute inset-2 rounded-r-xl rounded-l border border-white/[0.08] pointer-events-none" />

                  <div className="relative flex flex-1 flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-300">Trana · Law Library</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${fStyle.badge}`}
                      >
                        {folder.volumes.length} {folder.volumes.length === 1 ? "Volume" : "Volumes"}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className={`h-11 w-11 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform ${fStyle.iconBox}`}>
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="max-w-[18rem] font-serif text-xl md:text-2xl font-bold leading-tight text-white transition-colors">
                        {folder.folder_title}
                      </h3>
                      <p className="text-xs md:text-sm text-neutral-200 leading-relaxed font-light line-clamp-3">
                        {folder.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {folder.volumes.slice(0, 3).map((v) => (
                          <span key={v.id} className={`text-[10px] font-mono px-2 py-0.5 rounded border ${fStyle.chip}`}>
                            {v.short_name}
                          </span>
                        ))}
                        {folder.volumes.length > 3 && <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${fStyle.chip}`}>+{folder.volumes.length - 3}</span>}
                      </div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                        {folder.volumes.reduce((count, volume) => count + volume.key_provisions.length, 0)} reading notes
                      </span>
                    </div>

                    <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[10px] text-emerald-200 truncate max-w-[165px]">
                      {folder.source_label}
                    </span>
                    <span className={`font-bold flex items-center gap-1 shrink-0 uppercase tracking-wider ${fStyle.cta}`}>
                      <span>Read book</span>
                      <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
