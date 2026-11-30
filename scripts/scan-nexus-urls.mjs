
/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — NEXUS AGENCY EDITION (SYS03 MASTER DATASET V20.95)
// Súbor: scripts/scan-nexus-urls.mjs
// Status: 100% GROUNDED // AUTONOMOUS AGENCY URL CRAWLER & SITEMAP GENERATOR
// Core Version: AGENCY-SCANNER V20.95_STABLE
// Autor: Dušan Fajnor @nexus-core2Mb (CyberTech Architect)
// ============================================================================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

console.log(
  "\x1b[36m%s\x1b[0m",
  "👑 [NEXUS AGENCY CRAWLER]: Štartujem autonómny sken infraštruktúry agentúry...",
);

const AGENCY_BASE_URL = "https://agency.projekt-nexus.sk";

// 1. KANONICKÁ DÁTOVÁ MATRICA PRE NEXUS AGENCY
const categories = {
  "Main Nodes (Home & Entry)": new Set(),
  "Agency Services (18x B2B Inžiniering)": new Set(),
  "Operations & Workflow (Ghost-Mode)": new Set(),
  "Client Zone & Identity (Uplink)": new Set(),
  "Knowledge & Transmission (Blog)": new Set(),
  "Legal & SLA Guarantees": new Set(),
};

// 🛡️ POMOCNÁ FUNKCIA: BEZPEČNÉ ČÍTANIE SÚBORU
function readFileSafe(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (fs.existsSync(fullPath)) {
    return fs.readFileSync(fullPath, "utf-8");
  }
  return "";
}

// 🛡️ POMOCNÁ FUNKCIA: KATEGORIZÁCIA URL PRE AGENCY
function categorizeAgencyUrl(url) {
  const clean = url.replace(AGENCY_BASE_URL, "");

  if (clean === "" || clean === "/" || clean === "/home") {
    categories["Main Nodes (Home & Entry)"].add(url);
  } else if (clean.includes("srv=") || clean.includes("/service")) {
    categories["Agency Services (18x B2B Inžiniering)"].add(url);
  } else if (clean.includes("/organizer") || clean.includes("/settings") || clean.includes("/operators")) {
    categories["Operations & Workflow (Ghost-Mode)"].add(url);
  } else if (clean.includes("/login") || clean.includes("/uplink")) {
    categories["Client Zone & Identity (Uplink)"].add(url);
  } else if (clean.includes("/blog")) {
    categories["Knowledge & Transmission (Blog)"].add(url);
  } else if (clean.includes("/vop") || clean.includes("/privacy")) {
    categories["Legal & SLA Guarantees"].add(url);
  } else {
    categories["Main Nodes (Home & Entry)"].add(url);
  }
}

// ============================================================================
// 🔍 FÁZA 1: SKEN ROUTINGU V APP.JSX
// ============================================================================
const appJsxCandidates = [
  "src/App.jsx",
  "apps/agency/src/App.jsx",
  "App.jsx",
];

let appJsxContent = "";
for (const cand of appJsxCandidates) {
  appJsxContent = readFileSafe(cand);
  if (appJsxContent) {
    console.log("\x1b[32m%s\x1b[0m", `✔ [App.jsx]: Nájdený a načítaný z ${cand}`);
    break;
  }
}

if (appJsxContent) {
  const routeRegex = /<Route[^>]*path=["']([^"']+)["']/g;
  let match;
  let routesFound = 0;

  while ((match = routeRegex.exec(appJsxContent)) !== null) {
    const rawPath = String(match || "").trim();
    if (rawPath && rawPath !== "*") {
      const cleanPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
      if (!cleanPath.includes(":")) {
        categorizeAgencyUrl(`${AGENCY_BASE_URL}${cleanPath}`);
        routesFound++;
      }
    }
  }
  console.log(
    "\x1b[32m%s\x1b[0m",
    `✔ [App.jsx]: Zoskenovaných ${routesFound} definovaných trás.`,
  );
}

// ============================================================================
// 🔍 FÁZA 2: SKEN SEO REGISTRA A 18 SLUŽIEB
// ============================================================================
const seoRegistryPath = path.join(ROOT_DIR, "shared/src/data/seoRegistry.js");
if (fs.existsSync(seoRegistryPath)) {
  const content = fs.readFileSync(seoRegistryPath, "utf-8");
  
  // Zachytenie kľúčov v SEO_REGISTRY
  const keyMatches = content.match(/["'](\/[a-zA-Z0-9_\-\.\/]+)["']\s*:/g);
  if (keyMatches) {
    keyMatches.forEach((m) => {
      const cleanKey = m.replace(/["':\s]/g, "");
      if (cleanKey !== "/404.html") {
        categorizeAgencyUrl(`${AGENCY_BASE_URL}${cleanKey}`);
      }
    });
  }
}

// Doplnenie 18 B2B inžinierskych služieb (SRV_01 až SRV_18)
for (let i = 1; i <= 18; i++) {
  const srvId = `SRV_${i.toString().padStart(2, "0")}`;
  categorizeAgencyUrl(`${AGENCY_BASE_URL}/?srv=${srvId}`);
}

// ============================================================================
// 📄 FÁZA 3: EXPORT DO FORMÁTOVANÉHO MARKDOWNU
// ============================================================================
let totalCount = 0;
let md = `# 👑 NEXUS AGENCY // MASTER B2B SITEMAP & URL REGISTER\n`;
md += `> **Generované skenerom:** \`scripts/scan-nexus-urls.mjs\`\n`;
md += `> **Dátum skenu:** ${new Date().toLocaleString("sk-SK")}\n`;
md += `> **Cieľová subdoména:** \`${AGENCY_BASE_URL}\`\n`;
md += `> **Kánon:** Nadštandard V20 // Zero Broken Links\n\n`;
md += `***\n\n`;

for (const [catName, urlSet] of Object.entries(categories)) {
  const urlList = Array.from(urlSet).sort();
  totalCount += urlList.length;
  md += `### 📂 ${catName} (${urlList.length})\n\n`;
  if (urlList.length === 0) {
    md += `_Žiadne detegované trasy v tejto kategórii._\n\n`;
  } else {
    urlList.forEach((u) => {
      md += `- [ ] \`${u}\`\n`;
    });
    md += `\n`;
  }
}

const outputPath = path.join(ROOT_DIR, "NEXUS_AGENCY_SITEMAP.md");
fs.writeFileSync(outputPath, md, "utf-8");

console.log(
  "\x1b[32m%s\x1b[0m",
  `\n✅ HOTOVO! Zoskenovaných celkovo ${totalCount} kánonických URL adries pre Nexus Agency.`,
);
console.log(
  "\x1b[35m%s\x1b[0m",
  `📁 Výsledný sitemap register bol uložený do: NEXUS_AGENCY_SITEMAP.md\n`,
);

