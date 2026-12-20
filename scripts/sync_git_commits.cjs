/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (GIT COMMITS SYNC V1.1)
// Súbor: scripts/sync_git_commits.cjs
// Status: 100% GROUNDED // MONOREPO READY // ZERO DEPENDENCIES
// ============================================================================
//
// 🎯 NA ČO SA POUŽÍVA (ÚČEL SKRIPTU):
// Tento skript slúži ako automatický zberač a archivátor Git histórie
// pre všetky verzie repozitára OS Genesis (6.0, v7, 7.0, 7.1, 7.2, 7.3).
// - Prehľadá nastavené lokálne repozitáre v pevnom poradí od starších po nové.
// - Z každého vytiahne kompletný `git log` vrátane presnej časovej pečiatky
//   (`YYYY-MM-DD HH:MM:SS +0100`), krátkeho hashu, Summary aj Description.
// - Zapíše časovú pečiatku poslednej synchronizácie do hlavičky súboru.
// - Výsledok uloží do `D:\Projects\zaznamy-git-commits.md` pre import do zdrojov.
// - Porovná predchádzajúci stav súboru a v termináli vypíše iba nové commity,
//   ktoré od posledného spustenia pribudli.
//
// 🚀 AKO TO POUŽÍVAŤ (KROK ZA KROKOM):
// 1. Ak si pushoval z iného zariadenia alebo upravoval kód na webe GitHubu,
//    urob si najprv `git pull` v príslušných repozitároch.
// 2. Otvor terminál v koreni monorepa (`projekt-nexus-monorepo_7.1`).
// 3. Spusti príkaz:
//      node scripts/sync_git_commits.cjs
// 4. Skript aktualizuje `D:\Projects\zaznamy-git-commits.md` a vypíše prírastok
//    nových commitov.
// 5. V zošite nahraď starý zdroj `zaznamy-git-commits.md` touto novou verziou.
// ============================================================================

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const CORE_VERSION = "SGC-CommitSync V1.1";
const OUTPUT_FILE = "D:\\Projects\\zaznamy-git-commits.md";

// 1. Register repozitárov (najprv staršie verzie, pod nimi aktuálne 7.1 – 7.3)
const REPOS = [
  { name: "6.0 | projekt-nexus-monorepo_6.0", path: "D:\\Projects\\projekt-nexus-monorepo_6.0" },
  { name: "v7  | projekt-nexus-monorepo-v7", path: "D:\\Projects\\projekt-nexus-monorepo-v7" },
  { name: "7.0 | projekt-nexus-monorepo_7.0", path: "D:\\Projects\\projekt-nexus-monorepo_7.0" },
  { name: "7.1 | projekt-nexus-monorepo_7.1", path: "D:\\Projects\\projekt-nexus-monorepo_7.0\\projekt-nexus-monorepo_7.1" },
  { name: "7.2 | nexus-agency-monorepo_7.2", path: "D:\\Projects\\projekt-nexus-monorepo_7.0\\nexus-agency-monorepo_7.2" },
  { name: "7.3 | subdomens-monorepo_7.3", path: "D:\\Projects\\projekt-nexus-monorepo_7.0\\subdomens-monorepo_7.3" },
];

// 2. Extrakcia existujúcich hashov pred aktualizáciou (pre detekciu nových commitov)
function extractExistingHashes(filePath) {
  const hashes = new Set();
  if (!fs.existsSync(filePath)) return hashes;

  const content = String(fs.readFileSync(filePath, "utf8") || "");
  const regex = /^### \d{4}-\d{2}-\d{2}[^|\n]*\| ([0-9a-f]+) \|/gim;
  let match;
  while ((match = regex.exec(content)) !== null) {
    hashes.add(String(match[1] || "").trim());
  }
  return hashes;
}

// 3. Zber git logu z jedného repozitára (s časovou pečiatkou %ci)
function readRepoLog(repoPath) {
  return execFileSync(
    "git",
    ["-C", repoPath, "--no-pager", "log", "--pretty=format:### %ci | %h | %s%n%n%b%n---%n"],
    { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 },
  );
}

// 4. Exekúcia synchronizácie
console.log("=======================================================");
console.log(`🤖 ${CORE_VERSION}: Spúšťam aktualizáciu commitov...`);
console.log(`💾 Cieľový súbor: ${OUTPUT_FILE}`);
console.log("=======================================================");

const previousHashes = extractExistingHashes(OUTPUT_FILE);
const newCommits = [];
const syncTimestamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

const chunks = [
  "# NEXUS OS — HISTÓRIA COMMITOV (6.0 – 7.3)",
  `> Posledná aktualizácia: ${syncTimestamp}\n`,
];

for (const repo of REPOS) {
  const gitDir = path.join(repo.path, ".git");
  if (!fs.existsSync(gitDir)) {
    console.warn(`⚠️ Preskakujem (chýba .git): ${repo.path}`);
    continue;
  }

  try {
    const rawLog = String(readRepoLog(repo.path) || "").trim();
    chunks.push(`\n## 📦 ${repo.name}\n\n${rawLog}\n`);

    // Detekcia nových commitov oproti predošlému súboru
    const lines = rawLog.split(/\r?\n/);
    for (const line of lines) {
      const m = String(line || "").match(/^### (\d{4}-\d{2}-\d{2}[^|]+?) \| ([0-9a-f]+) \| (.+)$/i);
      if (m) {
        const commitHash = String(m[2] || "").trim();
        if (!previousHashes.has(commitHash)) {
          const repoTag = String(String(repo.name || "").split("|")[0] || "").trim();
          newCommits.push(`[${repoTag}] ${String(m[1] || "").trim()} | ${commitHash} | ${String(m[3] || "").trim()}`);
        }
      }
    }

    console.log(`✅ Načítané: ${repo.name}`);
  } catch (err) {
    console.error(`❌ ERROR [${repo.name}]:`, err.message);
  }
}

// 5. Zápis a sumár do konzoly
try {
  const outDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  fs.writeFileSync(OUTPUT_FILE, chunks.join("\n"), "utf8");

  console.log("=======================================================");
  if (newCommits.length > 0) {
    console.log(`🆕 Pribudlo nových commitov: ${newCommits.length}`);
    newCommits.slice(0, 15).forEach((c) => console.log(`   + ${c}`));
    if (newCommits.length > 15) {
      console.log(`   ... a ďalších ${newCommits.length - 15} commitov.`);
    }
  } else {
    console.log("🟢 Žiadne nové commity — súbor je už aktuálny.");
  }
  console.log(`📄 Uložené do: ${OUTPUT_FILE}`);
} catch (err) {
  console.error("❌ FATAL ERROR PRI ZÁPISE:", err.message);
  process.exit(1);
}

console.log("=======================================================");