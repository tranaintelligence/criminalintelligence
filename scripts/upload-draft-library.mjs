import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { createClient } from "@supabase/supabase-js";

const [englishRootArg, hindiRootArg, catalogArg = "public/draft-library/catalog.json"] = process.argv.slice(2);
const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = "legal-draft-library";

if (!englishRootArg || !hindiRootArg) {
  console.error("Usage: node scripts/upload-draft-library.mjs <english-root> <hindi-root> [catalog-json]");
  process.exit(1);
}
if (!supabaseUrl || !serviceRoleKey) {
  console.error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the local environment; never put the service key in source code.");
  process.exit(1);
}

const roots = {
  English: path.resolve(englishRootArg),
  Hindi: path.resolve(hindiRootArg),
};
const catalogPath = path.resolve(catalogArg);
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { error: bucketError } = await supabase.storage.createBucket(bucket, { public: false });
if (bucketError && !/already exists/i.test(bucketError.message)) {
  throw new Error(`Could not create private storage bucket: ${bucketError.message}`);
}

let completed = 0;
let failed = 0;
let cursor = 0;
const concurrency = 3;
const entries = catalog.entries;
const contentTypes = {
  DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  DOC: "application/msword",
  RTF: "application/rtf",
  PDF: "application/pdf",
};

async function worker() {
  while (true) {
    const index = cursor++;
    if (index >= entries.length) return;
    const entry = entries[index];
    const root = roots[entry.language];
    const sourceFile = path.resolve(root, entry.sourcePath);
    if (!sourceFile.startsWith(`${root}${path.sep}`)) {
      failed++;
      console.error(`Skipped unsafe source path: ${entry.title}`);
      continue;
    }

    try {
      const body = await fs.readFile(sourceFile);
      const { error } = await supabase.storage.from(bucket).upload(entry.storagePath, body, {
        contentType: contentTypes[entry.format] || "application/octet-stream",
        upsert: true,
      });
      if (error) throw error;
      completed++;
    } catch (error) {
      failed++;
      console.error(`Failed ${entry.title}: ${error instanceof Error ? error.message : String(error)}`);
    }

    if ((completed + failed) % 100 === 0) {
      console.log(`Processed ${completed + failed}/${entries.length}; uploaded ${completed}; failed ${failed}`);
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));
console.log(`Finished: ${completed} uploaded, ${failed} failed, ${entries.length} total.`);
if (failed) process.exitCode = 1;
