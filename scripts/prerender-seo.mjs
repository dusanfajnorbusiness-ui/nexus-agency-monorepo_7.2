/* eslint-disable no-undef */

// ============================================================================
// 👑 NEXUS AGENCY DIGITAL INFRASTRUKTURE (SYS03 MASTER DATASET V20.95)
// Súbor: scripts/prerender-seo.mjs
// Status: 100% GROUNDED // MASTER GLOBAL SEO PRERENDER ENGINE (ROOT V20)
// ============================================================================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

// 🗺️ MAPOVANIE APPLIKÁCIÍ A ICH PRODUKČNÝCH DIST ADRESÁROV
const APP_TARGETS = {
  "main-web": path.join(ROOT_DIR, "apps/main-web/dist"),
  agency: path.join(ROOT_DIR, "dist"),
  shop: path.join(ROOT_DIR, "apps/shop/dist"),
  operators: path.join(ROOT_DIR, "apps/operators/dist"),
  settings: path.join(ROOT_DIR, "apps/settings/dist"),
  admin: path.join(ROOT_DIR, "apps/admin/dist"),
  blog: path.join(ROOT_DIR, "apps/blog/dist"),
  uplink: path.join(ROOT_DIR, "apps/uplink/dist"),
};

// 🛡️ V20 CANONICAL BASE DOMAIN (STRICTLY S WWW PRE VERIFY BEZ 307 REDIRECTU)
const baseUrl = "https://www.projekt-nexus.sk";

// Pomocná funkcia: Odstráni všetky staré Open Graph, Twitter a Canonical tagy pred novým zápisom
function stripExistingMetaTags(html) {
  return html
    .replace(/<link rel=["']canonical["'][^>]*\/?>/gi, "")
    .replace(/<meta property=["']og:[^"']+["'][^>]*\/?>/gi, "")
    .replace(/<meta name=["']twitter:[^"']+["'][^>]*\/?>/gi, "");
}

function generateV20MetaPackage(
  seoData = {},
  route = "/",
  customBase = "https://" + "www." + "projekt-nexus.sk",
) {
  const canonicalBase = customBase;
  const fullUrl =
    seoData.ogUrl || `${canonicalBase}${route === "/" ? "" : route}`;

  // Bezpečné zlúčenie dát so záložnými hodnotami
  const title =
    seoData.ogTitle || seoData.title || "PROJEKT NEXUS | OS GENESIS";
  const description =
    seoData.ogDescription ||
    seoData.description ||
    "Kybernetický operačný systém a dátová matrica pre optimalizáciu vedomia.";
  const DEFAULT_FALLBACK_IMAGE =
    "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/pagesMaster/16x9_desktop/homePage-16x9.jpg";

  const image = seoData.ogImage || seoData.image || DEFAULT_FALLBACK_IMAGE;
  const themeColor = seoData.themeColor || "#03080a";

  const author = seoData.author || "PROJEKT NEXUS // OS GENESIS";
  const robots =
    seoData.robots ||
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const imageWidth = seoData.imageWidth || 1920;
  const imageHeight = seoData.imageHeight || 1080;
  const imageType = seoData.imageType || "image/jpeg";

  const cleanTitle = String(title || "")
    .replace(/"/g, '\\"')
    .replace(/[\r\n]+/g, " ");
  const cleanDesc = String(description || "")
    .replace(/"/g, '\\"')
    .replace(/[\r\n]+/g, " ");

  return `
    <!-- 🛡️ SYSTÉMOVÉ VLASTNOSTI SÚBORU & ROBOTI -->
    <link rel="canonical" href="${fullUrl}" />
    <meta name="author" content="${author}" />
    <meta name="creator" content="NEXUS Core Architecture" />
    <meta name="publisher" content="PROJEKT NEXUS" />
    <meta name="robots" content="${robots}" />
    <meta name="theme-color" content="${themeColor}" />
    <meta name="color-scheme" content="dark" />

    <!-- 🌐 OPEN GRAPH / FACEBOOK / DISCORD / LINKEDIN -->
    <meta property="og:type" content="${seoData.ogType || "website"}" />
    <meta property="og:site_name" content="${seoData.siteName || "PROJEKT NEXUS OS"}" />
    <meta property="og:locale" content="${seoData.locale || "sk_SK"}" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="${imageWidth}" />
    <meta property="og:image:height" content="${imageHeight}" />
    <meta property="og:image:alt" content="${cleanTitle}" />
    <meta property="og:image:type" content="${imageType}" />

    <!-- 🐦 TWITTER / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />

    <!-- 🧠 ŠTRUKTÚROVANÉ DÁTA (JSON-LD) PRE AI VYHĽADÁVAČE -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "${cleanTitle}",
      "description": "${cleanDesc}",
      "url": "${fullUrl}",
      "inLanguage": "sk-SK",
      "publisher": {
        "@type": "Organization",
        "name": "PROJEKT NEXUS",
        "url": "${canonicalBase}"
      }
    }
    </script>
  `;
}

function formatTimestamp(dateObj) {
  const d = dateObj || new Date();
  return d.toISOString().replace("T", " ").substring(0, 19);
}

function safeWriteHtmlWithTimestamp(filePath, newHtml, routeLabel) {
  const fileExists = fs.existsSync(filePath);
  if (fileExists) {
    const existingHtml = fs.readFileSync(filePath, "utf8");
    if (existingHtml === newHtml) {
      const stats = fs.statSync(filePath);
      const lastModTime = formatTimestamp(stats.mtime);
      console.log(
        `  ⚪ [UNMODIFIED // AKTUÁLNY] ➔ ${routeLabel.padEnd(16)} (Zostáva z: ${lastModTime})`,
      );
      return { updated: false, lastMod: stats.mtime.toISOString().split("T") };
    }
  }

  fs.writeFileSync(filePath, newHtml, "utf8");
  const now = new Date();
  const updateTime = formatTimestamp(now);
  console.log(
    `  ⚡ [PREPÍSANÝ // UPDATED]   ➔ ${routeLabel.padEnd(16)} (Čas pečiatky: ${updateTime})`,
  );
  return { updated: true, lastMod: now.toISOString().split("T") };
}

async function executeGlobalPrerender() {
  console.log(
    "⚡ [NEXUS MASTER SEO V20]: Spúšťam globálny SEO Snapshot & Prerender pre celé monorepo...",
  );

  // 1. NAČÍTANIE ZDIELANÉHO SEO REGISTRA ZO SHARED
  let SEO_REGISTRY = {};
  let resolveSeoData = null;
  try {
    const registryPath = path.join(ROOT_DIR, "shared/src/data/seoRegistry.js");
    if (fs.existsSync(registryPath)) {
      const fileUrl = `file://${registryPath.replace(/\\/g, "/")}`;
      const mod = await import(fileUrl);
      SEO_REGISTRY = mod.SEO_REGISTRY || mod.default || {};
      resolveSeoData =
        typeof mod.resolveSeoData === "function" ? mod.resolveSeoData : null;
      console.log(
        "  🟢 [SEO REGISTRY]: Zbernica /shared/src/data/seoRegistry.js úspešne načítaná.",
      );
    }
  } catch (e) {
    console.warn(
      "  ⚠️ [SEO REGISTRY WARNING]: Zlyhal import shared/src/data/seoRegistry.js:",
      e.message,
    );
  }

  let totalProcessed = 0;
  const globalSitemapRoutes = new Set();

  // 2. EXEKÚCIA PRE KAŽDÚ APLIKÁCIU V MONOREPE
  for (const [appName, distPath] of Object.entries(APP_TARGETS)) {
    const indexPath = path.join(distPath, "index.html");

    if (!fs.existsSync(indexPath)) {
      console.log(
        `  ⏩ [SKIP APP]: ${appName} nemá vygenerovaný dist/index.html (presakujem).`,
      );
      continue;
    }

    const templateHtml = fs.readFileSync(indexPath, "utf8");
    const appBaseUrl =
      appName === "agency"
        ? "https://" + "agency." + "projekt-nexus.sk"
        : baseUrl;
    const appRoute =
      appName === "main-web" || appName === "agency" ? "/" : `/${appName}`;
    const seo = SEO_REGISTRY[appRoute] || {};
    const title =
      seo.ogTitle || seo.title || `PROJEKT NEXUS | ${appName.toUpperCase()}`;
    const desc =
      seo.ogDescription || seo.description || "NEXUS OS Genesis Modul.";

    // 🛡️ Pre koreňovú stránku aj všetky apps generujeme kompletný V20 balík
    const metaPackage = generateV20MetaPackage(seo, appRoute, appBaseUrl);

    let customHtml = stripExistingMetaTags(templateHtml)
      .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
      .replace(
        /<meta name="description" content=".*?"\s*\/?>/i,
        `<meta name="description" content="${desc}" />`,
      );

    customHtml = customHtml.replace("</head>", `${metaPackage}\n</head>`);
    safeWriteHtmlWithTimestamp(indexPath, customHtml, appRoute);
    totalProcessed++;
    if (appName !== "agency") {
      globalSitemapRoutes.add(appRoute);
    }

    // 🏢 DYNAMICKÉ VPEČENIE 18 SLUŽIEB + PODSTRÁNOK PRE AGENCY + SAMOSTATNÁ SITEMAPA
    if (appName === "agency") {
      const agencyStaticRoutes = ["/home", "/vop", "/privacy"];
      const agencyServiceRoutes = Object.keys(SEO_REGISTRY).filter((key) =>
        key.startsWith("/service/"),
      );
      const allAgencySubRoutes = [
        ...agencyStaticRoutes,
        ...agencyServiceRoutes,
      ];

      allAgencySubRoutes.forEach((subRoute) => {
        const subSeo = SEO_REGISTRY[subRoute] || {};
        const subTitle = subSeo.ogTitle || subSeo.title || title;
        const subDesc = subSeo.ogDescription || subSeo.description || desc;
        const subDir = path.join(distPath, subRoute.replace(/^\//, ""));
        fs.mkdirSync(subDir, { recursive: true });

        const subMetaPackage = generateV20MetaPackage(
          subSeo,
          subRoute,
          appBaseUrl,
        );
        let subHtml = stripExistingMetaTags(templateHtml)
          .replace(/<title>.*?<\/title>/i, `<title>${subTitle}</title>`)
          .replace(
            /<meta name="description" content=".*?"\s*\/?>/i,
            `<meta name="description" content="${subDesc}" />`,
          );
        subHtml = subHtml.replace("</head>", `${subMetaPackage}\n</head>`);

        safeWriteHtmlWithTimestamp(
          path.join(subDir, "index.html"),
          subHtml,
          subRoute,
        );
        totalProcessed++;
      });

      // Generovanie samostatnej sitemap.xml pre agency.projekt-nexus.sk
      const agencyToday = new Date().toISOString().split("T")[0];
      let agencySitemap = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      agencySitemap += `<urlset xmlns="[suspicious link removed]">\n`;
      ["/", ...allAgencySubRoutes].forEach((r) => {
        const locUrl = r === "/" ? appBaseUrl : `${appBaseUrl}${r}`;
        const prio =
          r === "/" ? "1.0" : r.startsWith("/service/") ? "0.9" : "0.7";
        agencySitemap += `  <url>\n`;
        agencySitemap += `    <loc>${locUrl}</loc>\n`;
        agencySitemap += `    <lastmod>${agencyToday}</lastmod>\n`;
        agencySitemap += `    <changefreq>weekly</changefreq>\n`;
        agencySitemap += `    <priority>${prio}</priority>\n`;
        agencySitemap += `  </url>\n`;
      });
      agencySitemap += `</urlset>\n`;
      fs.writeFileSync(
        path.join(distPath, "sitemap.xml"),
        agencySitemap,
        "utf8",
      );
      console.log(
        `  🟢 [AGENCY SITEMAP]: Vygenerovaná sitemap.xml (${1 + allAgencySubRoutes.length} URL) v dist/sitemap.xml`,
      );
    }

    // Dynamic generation for 16 Cognitive Dimensions inside main-web
    if (appName === "main-web") {
      for (let i = 0; i <= 15; i++) {
        const dimId = `ID${i.toString().padStart(2, "0")}`;
        const dimRoute = `/${dimId}`;
        const dimTargetDir = path.join(distPath, dimId);
        fs.mkdirSync(dimTargetDir, { recursive: true });

        const dimSeo = SEO_REGISTRY[dimRoute] || {};
        const dimTitle = dimSeo.title || `PROJEKT NEXUS | Dimenzia ${dimId}`;
        const dimDesc =
          dimSeo.description ||
          `Sémantická matrica a dátový uzol ${dimId} pre OS Genesis.`;

        // 1. Vygenerujeme kompletný meta balík cez centrálnu funkciu
        const dimMetaPackage = generateV20MetaPackage(dimSeo, dimRoute);

        // 2. Očistíme šablónu od starých tagov a vymeníme title a description
        let dimHtml = stripExistingMetaTags(templateHtml)
          .replace(/<title>.*?<\/title>/i, `<title>${dimTitle}</title>`)
          .replace(
            /<meta name="description" content=".*?"\s*\/?>/i,
            `<meta name="description" content="${dimDesc}" />`,
          );

        // 3. Vložíme kompletný meta balík pred </head>
        dimHtml = dimHtml.replace("</head>", `${dimMetaPackage}\n</head>`);

        safeWriteHtmlWithTimestamp(
          path.join(dimTargetDir, "index.html"),
          dimHtml,
          dimRoute,
        );
        totalProcessed++;
        if (appName !== "agency") {
          globalSitemapRoutes.add(appRoute);
        }
      }
    }

    console.log(`  🟢 [SEO SNAPSHOT GENERATED] ➔ App: ${appName}`);
  }

  // 3. GENERISANIE GLOBÁLNEJ SITEMAP.XML IN ROOT & DIST
  const today = new Date().toISOString().split("T")[0];
  let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  sitemapXml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  Array.from(globalSitemapRoutes)
    .sort()
    .forEach((route) => {
      const fullUrl = route === "/" ? baseUrl : `${baseUrl}${route}`;
      sitemapXml += `  <url>\n`;
      sitemapXml += `    <loc>${fullUrl}</loc>\n`;
      sitemapXml += `    <lastmod>${today}</lastmod>\n`;
      sitemapXml += `    <changefreq>weekly</changefreq>\n`;
      sitemapXml += `    <priority>${route === "/" ? "1.0" : "0.8"}</priority>\n`;
      sitemapXml += `  </url>\n`;
    });
  sitemapXml += `</urlset>\n`;

  const publicSitemapPath = path.join(ROOT_DIR, "public/sitemap.xml");
  const mainWebDistSitemapPath = path.join(
    ROOT_DIR,
    "apps/main-web/dist/sitemap.xml",
  );

  if (fs.existsSync(path.join(ROOT_DIR, "public"))) {
    fs.writeFileSync(publicSitemapPath, sitemapXml, "utf8");
  }
  if (fs.existsSync(path.join(ROOT_DIR, "apps/main-web/dist"))) {
    fs.writeFileSync(mainWebDistSitemapPath, sitemapXml, "utf8");
  }

  const rootPublicDir = path.join(ROOT_DIR, "public");
  if (!fs.existsSync(rootPublicDir)) {
    fs.mkdirSync(rootPublicDir, { recursive: true });
  }
  const rootPublicSitemapPath = path.join(rootPublicDir, "sitemap.xml");
  fs.writeFileSync(rootPublicSitemapPath, sitemapXml, "utf8");

  const mainDist = path.join(ROOT_DIR, "apps/main-web/dist");
  const subApps = [
    // 🏛️ KOREŇOVÉ A SYSTÉMOVÉ UZLY
    "home",
    "matrix",
    "kyberpsychologia",
    "login",
    "vop",
    "privacy",
    "admin",
    "uplink",
    "blog",
    "shop",
    "operators",
    "settings",

    // 🛡️ SETTINGS & WALLET DETI (MASTER-PLAN V6)
    "settings/permissions",
    "settings/wallet",
    "settings/dossier",
    "settings/health",
    "settings/connections",
    "settings/register",
    "settings/registration",
    "settings/contacts",
    "settings/auth",
    "settings/auth_matrix",
    "settings/notifications",

    // 👥 OPERATORS DETI & RADAR
    "operators/database",
    "operators/databasa",
    "operators/competition",
    "operators/matrix-sutaz",
    "operator/nexus-core2Mb",
    "operator/revenue-architect",
    "operator/sergeant-core2Mb",

    // 🛒 E-SHOP 6 SÚRODENCOV
    "shop/documents",
    "shop/images",
    "shop/audios",
    "shop/videos",
    "shop/apps",

    // 📺 SYS MODULY (Kánonické aliasy)
    "Sys01_VideoNodes",
    "Sys02_Mentoring",
    "Sys03_ImgGallery",
    "Sys04_VideoGallery",
    "SYS05_Directory",
    "video_nodes",
    "video_mentoring",
    "nexus_img_gallery",
    "nexus_video_gallery",
    "sys05-directory",
    "nexus_directory",
  ];

  if (fs.existsSync(mainDist)) {
    const mainTemplatePath = path.join(mainDist, "index.html");
    const mainTemplateHtml = fs.readFileSync(mainTemplatePath, "utf8");

    subApps.forEach((subApp) => {
      const subAppRoute = `/${subApp}`;
      const targetDir = path.join(mainDist, subApp);
      fs.mkdirSync(targetDir, { recursive: true });

      // Vytiahneme SEO dáta – buď priamy zásah dieťaťa, alebo zdedeného rodiča
      const seo =
        typeof resolveSeoData === "function"
          ? resolveSeoData(subAppRoute)
          : SEO_REGISTRY[subAppRoute] || SEO_REGISTRY["/"] || {};
      const title =
        seo.ogTitle || seo.title || `PROJEKT NEXUS | ${subApp.toUpperCase()}`;
      const desc =
        seo.ogDescription ||
        seo.description ||
        `Oficiálny uzol ${subApp} v Sieti OS Genesis.`;
      const ogUrl = seo.ogUrl
        ? seo.ogUrl.replace("https://projekt-nexus.sk", baseUrl)
        : `${baseUrl}${subAppRoute}`;
      const canonicalUrl = seo.fallbackUrl
        ? seo.fallbackUrl.replace("https://projekt-nexus.sk", baseUrl)
        : ogUrl;
      const image =
        seo.ogImage ||
        seo.image ||
        `${baseUrl}/img-nexus/pages/${subApp}Page.jpg`;
      const themeColor = seo.themeColor || "#39FF14";

      // 🛡️ Master balík: Autor, roboti, OG 1920x1080, Twitter summary_large_image, JSON-LD Schema
      const pageMetaPackage = generateV20MetaPackage(seo, subAppRoute);

      // 🛡️ V20 DEFENZÍVNA OČISTA: Zmažeme zdedené OG tagy z root index.html a vložíme unikátne pre tento uzol
      let subHtml = stripExistingMetaTags(mainTemplateHtml)
        .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
        .replace(
          /<meta name="description" content=".*?"\s*\/?>/i,
          `<meta name="description" content="${desc}" />`,
        )
        .replace(
          /<meta name="theme-color" content=".*?"\s*\/?>/i,
          `<meta name="theme-color" content="${themeColor}" />`,
        );

      subHtml = subHtml.replace("</head>", `${pageMetaPackage}\n</head>`);
      fs.writeFileSync(path.join(targetDir, "index.html"), subHtml, "utf8");
      console.log(
        ` 🟢 [SEO NODE BAKED] ➔ ${subAppRoute} (Chrbtica: main-web | Dáta: seoRegistry)`,
      );
    });
  }

  console.log(
    `✅ [NEXUS MASTER SEO V20]: Úspešne vygenerovaných ${totalProcessed} statických uzlov a sitemap.xml!`,
  );
}

executeGlobalPrerender().catch((err) => {
  console.error("🔴 [GLOBAL SEO FATAL ERROR]:", err);
  process.exit(1);
});
