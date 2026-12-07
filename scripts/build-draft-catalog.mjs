import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const [englishRoot, hindiRoot, outputPath] = process.argv.slice(2);

if (!englishRoot || !hindiRoot || !outputPath) {
  console.error("Usage: node scripts/build-draft-catalog.mjs <english-root> <hindi-root> <output-json>");
  process.exit(1);
}

const supportedExtensions = new Set([".docx", ".doc", ".rtf", ".pdf"]);

function filesUnder(root) {
  const files = [];
  const visit = (directory) => {
    for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, item.name);
      if (item.isDirectory()) visit(fullPath);
      else if (supportedExtensions.has(path.extname(item.name).toLowerCase()) && !item.name.startsWith("~$")) {
        files.push(fullPath);
      }
    }
  };
  visit(root);
  return files;
}

function englishPracticeArea(relativePath) {
  const parts = relativePath.split(path.sep);
  const group = (parts[0] || "").toLowerCase();
  const topic = (parts[1] || "").toLowerCase();
  const text = `${group} ${topic} ${parts.join(" ")}`.toLowerCase();

  if (group === "english legal draft" && topic === "business") return "Business & Commercial";
  if (group.includes("business") || group.includes("hr")) {
    return /human resource|employment|labour|employee|workplace|industrial|hr box/.test(text)
      ? "Employment & Labour"
      : "Business & Commercial";
  }
  if (group === "gst") return "GST & Indirect Tax";
  if (group === "income tax") return "Income Tax";
  if (/(criminal|bail|fir|offence|cheque|negotiable instrument)/.test(text)) return "Criminal Law";
  if (/(family|marriage|divorce|custody|adoption|matrimonial|guardianship|succession|testamentary|will|inheritance)/.test(text)) return "Family & Succession";
  if (/(intellectual property|copyright|trade mark|patent)/.test(text)) return "Intellectual Property";
  if (/(company|corporate|partnership|co-operative|trust|insolvency|banking|finance|infrastructure)/.test(text)) return "Corporate & Finance";
  if (/(consumer|motor|tort|service case|labour|employment|shipping|transport)/.test(text)) return "Consumer, Service & Labour";
  if (/(agreement|contract|arbitration|conciliation|business|franchise|shipping)/.test(text)) return "Contracts & Disputes";
  if (/(lease|rent|sale|gift|mortgage|property|conveyanc|partition|easement|release|exchange|revenue|deed)/.test(text)) return "Property & Conveyancing";
  if (/(civil|procedure|pleading|writ|petition|affidavit|application|notice|injunction|specific relief|supreme court|vakalatnama)/.test(text)) return "Civil Procedure & Litigation";
  return "General Legal Drafts";
}

function hindiPracticeArea(topic) {
  const value = topic.toLowerCase();
  if (/दाण्डिक/.test(value)) return "आपराधिक विधि";
  if (/सिविल|अभिवचन|अभिहस्तांतरण|विनिर्दिष्ट अनुतोष|परिसीमा/.test(value)) return "दीवानी वाद एवं प्रक्रिया";
  if (/माध्यस्थम|संविदा/.test(value)) return "संविदा एवं वाणिज्य";
  if (/कंपनी|प्रधान एवं प्रतिभू/.test(value)) return "कंपनी एवं वित्त";
  if (/विवाह|उत्तराधिकार/.test(value)) return "परिवार एवं उत्तराधिकार";
  if (/उपभोक्ता|मोटर/.test(value)) return "उपभोक्ता एवं मोटर दुर्घटना";
  if (/मजदूरी|औद्योगिक/.test(value)) return "श्रम एवं रोजगार";
  if (/सुचना|सूचना/.test(value)) return "सूचना का अधिकार";
  if (/कर/.test(value)) return "कर";
  if (/पराक्रम्य/.test(value)) return "परक्राम्य लिखत";
  return "अन्य विधिक प्रारूप";
}

function makeEntry(filePath, root, language) {
  const relativePath = path.relative(root, filePath);
  const storageId = createHash("sha256").update(`${language}:${relativePath}`).digest("hex");
  const parts = relativePath.split(path.sep);
  const title = path.basename(filePath, path.extname(filePath)).replace(/\s+/g, " ").trim();
  const topic = language === "Hindi"
    ? (parts.length > 2 ? parts[1] : parts[0])
    : (parts[0] === "English Legal Draft" ? (parts[1] || "General Legal Drafts") : (parts[1] || parts[0]));

  return {
    id: `${language === "Hindi" ? "hi" : "en"}-${storageId}`,
    sourcePath: relativePath,
    storagePath: `${language === "Hindi" ? "hindi" : "english"}/${storageId}${path.extname(filePath).toLowerCase()}`,
    language,
    category: language === "Hindi" ? hindiPracticeArea(topic) : englishPracticeArea(relativePath),
    topic,
    title,
    format: path.extname(filePath).slice(1).toUpperCase(),
  };
}

const entries = [
  ...filesUnder(englishRoot).map((file) => makeEntry(file, englishRoot, "English")),
  ...filesUnder(hindiRoot).map((file) => makeEntry(file, hindiRoot, "Hindi")),
].sort((a, b) => a.language.localeCompare(b.language) || a.category.localeCompare(b.category) || a.topic.localeCompare(b.topic) || a.title.localeCompare(b.title));

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify({ version: 1, entries }, null, 0)}\n`, "utf8");
console.log(`Wrote ${entries.length} template records to ${outputPath}`);
