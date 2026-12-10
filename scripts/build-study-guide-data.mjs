import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STUDY_CENTRE_LESSONS, STUDY_CENTRE_ADVANCED_LESSONS } from "../src/lib/study-centre-lessons.ts";
import { STUDY_CENTRE_DEEP_LESSONS } from "../src/lib/study-centre-deep-lessons.ts";
import { SEED_LIBRARY_DOMAIN_FOLDERS } from "../src/lib/student-library-domain-seeds.ts";
import { SEED_ACTS } from "../src/lib/student-legal-library.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "tmp", "pdfs");
await mkdir(output, { recursive: true });
await writeFile(path.join(output, "study-centre-guide-data.json"), JSON.stringify({ courses: STUDY_CENTRE_LESSONS, advanced: STUDY_CENTRE_ADVANCED_LESSONS, deep: STUDY_CENTRE_DEEP_LESSONS, folders: SEED_LIBRARY_DOMAIN_FOLDERS, acts: SEED_ACTS }, null, 2), "utf8");
