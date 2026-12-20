/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (NODE LINES SCANNER V4.0 MONOREPO)
// Súbor: scripts/sync_node_lines.cjs
// Status: 100% GROUNDED // MONOREPO READY // ZERO PS1 WRAPPER
// ============================================================================
//
// 🎯 NA ČO SA POUŽÍVA (ÚČEL SKRIPTU):
// Tento skript slúži ako automatický zberač dát pre Vizuálne Tachometre
// na hlavnom portáli (`GlobalDimensionHub.jsx`).
// - Rekurzívne prehľadá celú zložku `apps/main-web/src/subPages`.
// - Nájde všetky `.jsx` uzly (`Node_IDxx_xx.jsx`, `IDxx_LOG-xx.jsx` aj sub-uzly).
// - Spočíta presný počet riadkov kódu v každom uzle (podpora CRLF aj LF).
// - Výsledky abecedne zoradí a zapíše do `apps/main-web/src/data/nodeStats.json`.
// - Bez tohto JSONu by tachometer nevedel vypočítať % naplnenia jednotlivých uzlov.
//
// 🚀 AKO TO POUŽÍVAŤ (KROK ZA KROKOM):
// 1. Kedykoľvek vytvoríš nový uzol alebo dopíšeš riadky do existujúceho `.jsx` uzla,
//    otvor terminál v koreňovom priečinku monorepa (tam, kde je `package.json`).
// 2. Spusti príkaz:
//      node scripts/sync_node_lines.cjs
// 3. Skript vypíše celkový počet naskenovaných uzlov a prepíše `nodeStats.json`.
// 4. Ak sa zmena na webe hneď neprejaví, urob tvrdý refresh prehliadača (Ctrl + F5)
//    alebo reštartuj dev server (`npm run dev`).
// ============================================================================

const fs = require("fs");
const path = require("path");

const CORE_VERSION = "SNL-NodeScanner V4.0";

// 1. Cesty v monorepe (root -> apps/main-web/src/...)
const projectRoot = path.resolve(__dirname, "..");
const subPagesDir = path.join(projectRoot, "apps", "main-web", "src", "subPages");
const outputFile = path.join(projectRoot, "apps", "main-web", "src", "data", "nodeStats.json");

const stats = {};

// 2. Rekurzívny skener .jsx uzlov
function scanDirectory(directory) {
  if (!fs.existsSync(directory)) {
    console.error(`❌ [SCANNER ERROR]: Priečinok neexistuje: ${directory}`);
    return;
  }

  const items = fs.readdirSync(directory);

  for (const item of items) {
    const fullPath = path.join(directory, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      scanDirectory(fullPath);
      continue;
    }

    if (!String(item || "").endsWith(".jsx")) continue;

    try {
      // Dekóduje Node_IDxx_xx.jsx, IDxx_LOG-xx.jsx aj sub-uzly Node_IDxx_xx_x.jsx
      const match = String(item || "").match(
        /(?:Node_)?(ID\d{2})_?(?:LOG-)?(\d+(?:_\d+)?)\.jsx/i,
      );

      if (!match) continue;

      const dimKey = String(match[1] || "").toUpperCase().trim();
      const numKey = String(match[2] || "").trim();
      const nodeId = `${dimKey}-${numKey}`;

      const content = fs.readFileSync(fullPath, "utf8");
      const lineCount = String(content || "").split(/\r?\n/).length;

      stats[nodeId] = lineCount;

      if (nodeId.includes("_")) {
        console.log(`🛠️ [SCANNER SONDA]: Sub-uzol dekódovaný: ${item} -> ${nodeId} (${lineCount} r.)`);
      }
    } catch (err) {
      console.error(`❌ ERROR [${item}]:`, err.message);
    }
  }
}

// 3. Exekúcia a deterministický zápis do nodeStats.json
console.log("=======================================================");
console.log(`🤖 ${CORE_VERSION}: Spúšťam synchronizáciu uzlov...`);
console.log(`📍 Root:   ${projectRoot}`);
console.log(`📂 Zdroj:  ${subPagesDir}`);
console.log(`💾 Výstup: ${outputFile}`);
console.log("=======================================================");

scanDirectory(subPagesDir);

try {
  const sortedStats = {};
  Object.keys(stats)
    .sort()
    .forEach((key) => {
      sortedStats[key] = stats[key];
    });

  const dataDir = path.dirname(outputFile);
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  fs.writeFileSync(outputFile, JSON.stringify(sortedStats, null, 2) + "\n", "utf8");

  const total = Object.keys(sortedStats).length;
  const id00Count = Object.keys(sortedStats).filter((id) => id.startsWith("ID00")).length;

  console.log(`✅ SYNC COMPLETE! Celkom uzlov: ${total}`);
  console.log(
    id00Count > 0
      ? `🟢 SEKTOR ID00: Detegovaných ${id00Count} uzlov (Mentor Hub).`
      : `🔴 SEKTOR ID00: Chýbajú dáta! Skontroluj názvy súborov v subPages.`,
  );
} catch (err) {
  console.error("❌ FATAL ERROR PRI ZÁPISE:", err.message);
  process.exit(1);
}

console.log("=======================================================");