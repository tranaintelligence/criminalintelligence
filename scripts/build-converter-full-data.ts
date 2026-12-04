import fs from "node:fs";
import path from "node:path";

interface CorpusRecord {
  act: string;
  code: "BNS" | "BNSS" | "BSA";
  section: string;
  subsection?: string;
  heading?: string;
  exact_text: string;
  source_url?: string;
}

interface ConverterRecord {
  src_act: string;
  src_sec: string;
  tgt_act: string;
  tgt_sec: string;
  title: string;
  mapping_type: string;
  src_wording: string;
  tgt_wording: string;
  changes_summary: string;
  punishment_comparison: string;
  procedural_shift?: string;
  transitional_note: string;
}

const ROOT = process.cwd();
const corpusRaw = JSON.parse(
  fs.readFileSync(path.join(ROOT, "legal_sources/corpus.json"), "utf8")
);
const corpusRecords: CorpusRecord[] = corpusRaw.records || [];

const registryPy = fs.readFileSync(
  path.join(ROOT, "legal_sources/registry.py"),
  "utf8"
);

function parseTupleBlock(blockName: string): Array<[string, string, string]> {
  const regex = new RegExp(`${blockName}\\s*=\\s*\\(([\\s\\S]*?)\\n\\)`, "m");
  const match = registryPy.match(regex);
  if (!match) return [];
  const rows: Array<[string, string, string]> = [];
  const rowRegex = /\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = rowRegex.exec(match[1]!)) !== null) {
    rows.push([m[1]!, m[2]!, m[3]!]);
  }
  return rows;
}

const ipcRows = parseTupleBlock("_IPC_TO_BNS");
const crpcRows = parseTupleBlock("_CRPC_TO_BNSS");
const ieaRows = parseTupleBlock("_IEA_TO_BSA");

const NEW_PROVISIONS: Record<string, { desc: string; title: string }> = {
  "BNS:69": { desc: "New in BNS 2023", title: "Sexual intercourse by employing deceitful means or false promise to marry" },
  "BNS:111": { desc: "New in BNS 2023", title: "Organised crime" },
  "BNS:112": { desc: "New in BNS 2023", title: "Petty organised crime" },
  "BNS:113": { desc: "New in BNS 2023", title: "Terrorist act" },
  "BNS:304": { desc: "New in BNS 2023", title: "Snatching" },
  "BNSS:105": { desc: "New in BNSS 2023", title: "Mandatory audio-video electronic recording of search and seizure" },
};

// Foundational structural start/end concordances
const EXTRA_STRUCTURAL: Record<string, { srcSec: string; title: string; type: string }> = {
  "BNS:1": { srcSec: "1 / 2", title: "Short title, commencement and application", type: "Modified Provision" },
  "BNS:2": { srcSec: "8–52A", title: "Definitions consolidated into Section 2 BNS", type: "Substantially Similar" },
  "BNS:4": { srcSec: "53", title: "Punishments (including newly added Community Service)", type: "Modified Provision" },
  "BNS:5": { srcSec: "54 / 55", title: "Commutation of sentence", type: "Substantially Similar" },
  "BNS:358": { srcSec: "Repeal", title: "Repeal of Indian Penal Code, 1860 & Savings Clause", type: "Modified Provision" },
  "BNSS:1": { srcSec: "1", title: "Short title, extent and commencement", type: "Substantially Similar" },
  "BNSS:2": { srcSec: "2", title: "Definitions (including audio-video electronic means & e-communication)", type: "Modified Provision" },
  "BNSS:6": { srcSec: "6", title: "Classes of Criminal Courts (omits Metropolitan Magistrates)", type: "Modified Provision" },
  "BNSS:531": { srcSec: "484", title: "Repeal of Code of Criminal Procedure, 1973 & Savings Clause", type: "Modified Provision" },
  "BSA:1": { srcSec: "1", title: "Short title, application and commencement", type: "Substantially Similar" },
  "BSA:2": { srcSec: "3 / 4", title: "Definitions (expanded document & electronic evidence definitions)", type: "Modified Provision" },
  "BSA:170": { srcSec: "Repeal", title: "Repeal of Indian Evidence Act, 1872 & Savings Clause", type: "Substantially Similar" },
};

function inferTitleFromText(code: string, sec: string, text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return `Section ${sec} of ${code}`;
  if (sec === "1") return "Short title, commencement and application";
  if (sec === "2" && /^(\(1\)\s*)?In this (Sanhita|Adhiniyam)/i.test(clean)) return "Definitions";

  // Trim leading subsection numbering like "(1) "
  let body = clean.replace(/^\(1\)\s*/, "");
  // Cut at first sentence terminator or semicolon if reasonably long
  const stopMatch = body.match(/^(.{18,110}?)[.;:—–]/);
  if (stopMatch && stopMatch[1]) {
    body = stopMatch[1].trim();
  } else if (body.length > 95) {
    const cut = body.slice(0, 95);
    const lastSpace = cut.lastIndexOf(" ");
    body = (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + "…";
  }
  return body.charAt(0).toUpperCase() + body.slice(1);
}

// Build corpus lookup per code, ignoring duplicate "1(1)" entry
const corpusByCode: Record<string, Map<string, CorpusRecord>> = {
  BNS: new Map(),
  BNSS: new Map(),
  BSA: new Map(),
};

for (const rec of corpusRecords) {
  if (!rec.section || rec.section === "1(1)") continue;
  const map = corpusByCode[rec.code];
  if (map && !map.has(rec.section)) {
    map.set(rec.section, rec);
  }
}

function buildPairDataset(
  code: "BNS" | "BNSS" | "BSA",
  srcActLabel: string,
  tgtActLabel: string,
  rows: Array<[string, string, string]>,
  maxSec: number
): ConverterRecord[] {
  // Index registry rows by target section (preserve multiple old sections mapping to 1 new section)
  const byTgt = new Map<string, Array<{ srcSec: string; title: string }>>();
  for (const [oldSec, newSec, title] of rows) {
    const list = byTgt.get(newSec) || [];
    list.push({ srcSec: oldSec, title });
    byTgt.set(newSec, list);
  }

  const MODIFIED_TGTS = new Set(["103", "303", "106", "304", "152", "64", "479", "35", "173", "63", "80", "57", "187"]);
  const SIMILAR_TGTS = new Set(["3", "111", "112", "191", "309", "310", "316", "318", "61"]);

  const out: ConverterRecord[] = [];
  const savingsClause =
    code === "BNS"
      ? "Section 358 BNS"
      : code === "BNSS"
      ? "Section 531 BNSS"
      : "Section 170 BSA";

  for (let n = 1; n <= maxSec; n++) {
    const secStr = String(n);
    const rec = corpusByCode[code]!.get(secStr);
    const exactText =
      rec?.exact_text ||
      `Official Gazette text of Section ${secStr} of ${tgtActLabel}.`;

    const mappedList = byTgt.get(secStr);
    const newProv = NEW_PROVISIONS[`${code}:${secStr}`];
    const extraStruct = EXTRA_STRUCTURAL[`${code}:${secStr}`];

    if (mappedList && mappedList.length > 0) {
      for (const m of mappedList) {
        let mappingType = "Exact Equivalent";
        if (MODIFIED_TGTS.has(secStr)) mappingType = "Modified Provision";
        else if (SIMILAR_TGTS.has(secStr)) mappingType = "Substantially Similar";

        out.push({
          src_act: srcActLabel,
          src_sec: m.srcSec,
          tgt_act: tgtActLabel,
          tgt_sec: secStr,
          title: m.title,
          mapping_type: mappingType,
          src_wording: `Historical statutory provision under ${srcActLabel} Section ${m.srcSec}: ${m.title}.`,
          tgt_wording: exactText,
          changes_summary: `Statutory alignment for ${m.title} from ${srcActLabel} Section ${m.srcSec} to ${tgtActLabel} Section ${secStr}.`,
          punishment_comparison: `Governed by ${tgtActLabel} Section ${secStr} framework for events on or after 1 July 2024.`,
          transitional_note: `For conduct or proceedings before 1 July 2024, ${srcActLabel} Section ${m.srcSec} continues to apply under ${savingsClause}.`,
        });
      }
    } else if (newProv) {
      out.push({
        src_act: srcActLabel,
        src_sec: "New in 2023",
        tgt_act: tgtActLabel,
        tgt_sec: secStr,
        title: newProv.title,
        mapping_type: "Modified Provision",
        src_wording: `No direct standalone provision existed in ${srcActLabel}; newly enacted in ${tgtActLabel} Section ${secStr}.`,
        tgt_wording: exactText,
        changes_summary: `Newly codified offence/procedure under ${tgtActLabel} Section ${secStr} (${newProv.title}).`,
        punishment_comparison: `Strictly applies prospectively from 1 July 2024 under ${tgtActLabel} Section ${secStr}.`,
        transitional_note: `Cannot be applied retroactively to acts committed before 1 July 2024 (Article 20(1) Constitution & ${savingsClause}).`,
      });
    } else if (extraStruct) {
      out.push({
        src_act: srcActLabel,
        src_sec: extraStruct.srcSec,
        tgt_act: tgtActLabel,
        tgt_sec: secStr,
        title: extraStruct.title,
        mapping_type: extraStruct.type,
        src_wording: `Corresponding structural provision in ${srcActLabel} (${extraStruct.srcSec}).`,
        tgt_wording: exactText,
        changes_summary: `${extraStruct.title} codified in ${tgtActLabel} Section ${secStr}.`,
        punishment_comparison: `Refer to Gazette text of ${tgtActLabel} Section ${secStr} for exact scope.`,
        transitional_note: `Verify pre/post 1 July 2024 applicability under ${savingsClause}.`,
      });
    } else {
      const inferredTitle = inferTitleFromText(code, secStr, exactText);
      out.push({
        src_act: srcActLabel,
        src_sec: "2023 Code",
        tgt_act: tgtActLabel,
        tgt_sec: secStr,
        title: inferredTitle,
        mapping_type: "2023 Provision",
        src_wording: `Consult ${srcActLabel} corresponding chapter or repeal savings for pre-1 July 2024 matters.`,
        tgt_wording: exactText,
        changes_summary: `${tgtActLabel} Section ${secStr} statutory provision (${inferredTitle}).`,
        punishment_comparison: `Applies to acts/proceedings governed by ${tgtActLabel} from 1 July 2024.`,
        transitional_note: `Conduct or procedural steps prior to 1 July 2024 remain governed by ${srcActLabel} under ${savingsClause}.`,
      });
    }
  }

  return out;
}

const dataset = {
  generated_at: new Date().toISOString(),
  IPC_BNS: buildPairDataset("BNS", "IPC 1860", "BNS 2023", ipcRows, 358),
  CRPC_BNSS: buildPairDataset("BNSS", "CrPC 1973", "BNSS 2023", crpcRows, 531),
  IEA_BSA: buildPairDataset("BSA", "IEA 1872", "BSA 2023", ieaRows, 170),
};

fs.mkdirSync(path.join(ROOT, "public/data"), { recursive: true });
const outPath = path.join(ROOT, "public/data/converter-full.json");
fs.writeFileSync(outPath, JSON.stringify(dataset), "utf8");

console.log(
  "Generated:",
  outPath,
  "IPC_BNS:", dataset.IPC_BNS.length,
  "CRPC_BNSS:", dataset.CRPC_BNSS.length,
  "IEA_BSA:", dataset.IEA_BSA.length,
  "SizeKB:", Math.round(fs.statSync(outPath).size / 1024)
);
