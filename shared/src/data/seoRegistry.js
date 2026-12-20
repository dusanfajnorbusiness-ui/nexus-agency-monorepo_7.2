// ============================================================================
// 👑 PROJECT NEXUS — NEXUS AGENCY (DIGITAL INFRASTRUCTURE V20.95)
// Súbor: shared/src/data/seoRegistry.js
// Status: STRICTLY GROUNDED // 100% SUPABASE CDN READY // B2B READY
// Core Version: SEO-REGISTRY-AGENCY V20.95_STABLE
// Autor: Dušan Fajnor @nexus-core2Mb (CyberTech Architect)
// ============================================================================

export const CDN_BASE =
  "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images";

// 🌐 KÁNONICKÝ REGISTER ADRIES PRE TLAČIDLÁ A NAVIGÁCIU
export const AGENCY_URL = "https://agency.projekt-nexus.sk";
export const HOME = "https://agency.projekt-nexus.sk/home";
export const UPLINK = "https://agency.projekt-nexus.sk/login";
export const BLOG = "https://agency.projekt-nexus.sk/blog";
export const OPERATORS = "https://agency.projekt-nexus.sk/operators";
export const ORGANIZER = "https://agency.projekt-nexus.sk/organizer";
export const SETTINGS = "https://agency.projekt-nexus.sk/settings";

export const SEO_REGISTRY = {
  // 🏢 1. HLAVNÝ ROOT ("/")
  "/": {
    title:
      "[ NEXUS AGENCY | DIGITAL INFRASTRUCTURE ]: Digitálna Infraštruktúra & B2B IT Exekúcia | Jedno-členná IT Armáda",
    description:
      "Komerčný Work UI Space a taktická základňa Jedno-člennej IT armády. Front-end chirurgia, UI/UX audity webov, dátová organizácia a vývoj softvéru na mieru.",
    themeColor: "#00F3FF",
    ogUrl: AGENCY_URL,
    ogType: "website",
    ogTitle:
      "[ NEXUS AGENCY | DIGITAL INFRASTRUCTURE ]: Digitálna Infraštruktúra & B2B IT Exekúcia | Jedno-členná IT Armáda",
    ogDescription:
      "Komerčný Work UI Space a taktická základňa Jedno-člennej IT armády. Front-end chirurgia, UI/UX audity webov, dátová organizácia a vývoj softvéru na mieru.",
    ogImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
    twitterCard: "summary_large_image",
    twitterTitle:
      "[ NEXUS AGENCY | DIGITAL INFRASTRUCTURE ]: Digitálna Infraštruktúra & B2B IT Exekúcia | Jedno-členná IT Armáda",
    twitterDescription:
      "Komerčný Work UI Space a taktická základňa Jedno-člennej IT armády. Front-end chirurgia, UI/UX audity webov, dátová organizácia a vývoj softvéru na mieru.",
    twitterImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
  },

  // 🏠 2. HOME UZOL ("/home")
  "/home": {
    title: "[ NEXUS AGENCY | HOME ]: Taktická Základňa & Prehľad B2B Operácií",
    description:
      "Centrálny uzol agentúry Nexus Agency. Prehľad technologických kapacít, portfólio 18 inžinierskych služieb a priamy prístup k exekúcii.",
    themeColor: "#00F3FF",
    ogUrl: HOME,
    ogType: "website",
    ogTitle: "[ NEXUS AGENCY | HOME ]: Taktická Základňa B2B Operácií",
    ogDescription:
      "Prehľad technologických kapacít a 18 inžinierskych služieb Jedno-člennej IT armády.",
    ogImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
    twitterCard: "summary_large_image",
    twitterTitle: "[ NEXUS AGENCY | HOME ]: Taktická Základňa B2B Operácií",
    twitterDescription:
      "Prehľad technologických kapacít a 18 inžinierskych služieb Jedno-člennej IT armády.",
    twitterImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
  },

  // 🔑 3. UPLINK / LOGIN ("/login")
  "/login": {
    title: "AGENCY UPLINK: Prihlásenie & Klientska Zóna | NEXUS AGENCY",
    description:
      "Vstupná brána klientskej zóny Nexus Agency. Autorizácia identity klienta a operátora, prístup k zmluvným projektom a komunikácii.",
    themeColor: "#A855F7",
    ogUrl: UPLINK,
    ogType: "website",
    ogTitle: "AGENCY UPLINK: Prihlásenie & Klientska Zóna | NEXUS AGENCY",
    ogDescription:
      "Vstupná brána klientskej zóny Nexus Agency. Autorizácia identity a správa zákaziek.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/UplinkModal-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "AGENCY UPLINK: Prihlásenie & Klientska Zóna | NEXUS AGENCY",
    twitterDescription:
      "Vstupná brána klientskej zóny Nexus Agency. Autorizácia identity a správa zákaziek.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/UplinkModal-16x9.jpg`,
  },

  // 📝 4. BLOG / SÉMANTICKÉ VYSIELANIE ("/blog")
  "/blog": {
    title:
      "AGENCY BLOG: Technologické Analýzy & IT Architektúra | NEXUS AGENCY",
    description:
      "Inžinierske prípadové štúdie, analýzy moderných webových technológií, Ghost-Mode exekúcie a optimalizácie digitálnej infraštruktúry.",
    themeColor: "#FF1493",
    ogUrl: BLOG,
    ogType: "website",
    ogTitle:
      "AGENCY BLOG: Technologické Analýzy & IT Architektúra | NEXUS AGENCY",
    ogDescription:
      "Inžinierske prípadové štúdie, analýzy technológií a optimalizácia digitálnej infraštruktúry.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/BlogPage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle:
      "AGENCY BLOG: Technologické Analýzy & IT Architektúra | NEXUS AGENCY",
    twitterDescription:
      "Inžinierske prípadové štúdie, analýzy technológií a optimalizácia digitálnej infraštruktúry.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/BlogPage-16x9.jpg`,
  },

  // 👥 5. OPERATORS ("/operators")
  "/operators": {
    title: "SIEŤ ENTÍT: Zoznam Operátorov & B2B Partneri | NEXUS AGENCY",
    description:
      "Prehľad aktívnych operátorov, certifikovaných vývojárov a technologických partnerov zapojených do siete Nexus Agency.",
    themeColor: "#00F3FF",
    ogUrl: OPERATORS,
    ogType: "website",
    ogTitle: "SIEŤ ENTÍT: Zoznam Operátorov & B2B Partneri | NEXUS AGENCY",
    ogDescription:
      "Prehľad aktívnych operátorov a partnerov zapojených do siete Nexus Agency.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/OperatorsPage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "SIEŤ ENTÍT: Zoznam Operátorov & B2B Partneri | NEXUS AGENCY",
    twitterDescription:
      "Prehľad aktívnych operátorov a partnerov zapojených do siete Nexus Agency.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/OperatorsPage-16x9.jpg`,
  },

  // 🗂️ 6. ORGANIZER / THE WORKFLOW ("/organizer")
  "/organizer": {
    title:
      "AGENCY ORGANIZER: Ghost-Mode Task Manager & Exekúcia | NEXUS AGENCY",
    description:
      "Interný a klientsky riadiaci systém pre sledovanie fáz projektov, SLA termínov doručenia a asynchrónnej hlbokej práce (Deep Work).",
    themeColor: "#FF9900",
    ogUrl: ORGANIZER,
    ogType: "website",
    ogTitle: "AGENCY ORGANIZER: Task Manager & Exekúcia | NEXUS AGENCY",
    ogDescription:
      "Riadiaci systém pre sledovanie fáz projektov a SLA termínov v Ghost-Móde.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/SettingsPage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "AGENCY ORGANIZER: Task Manager & Exekúcia | NEXUS AGENCY",
    twitterDescription:
      "Riadiaci systém pre sledovanie fáz projektov a SLA termínov v Ghost-Móde.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/SettingsPage-16x9.jpg`,
  },

  // ⚙️ 7. SETTINGS ("/settings")
  "/settings": {
    title: "AGENCY SETUP: Konfigurácia Klientskej Zóny | NEXUS AGENCY",
    description:
      "Správa klientskeho profilu, API prepojení, bezpečnostných kľúčov a preferencií notifikácií v systéme Nexus Agency.",
    themeColor: "#39FF14",
    ogUrl: SETTINGS,
    ogType: "website",
    ogTitle: "AGENCY SETUP: Konfigurácia Klientskej Zóny | NEXUS AGENCY",
    ogDescription:
      "Správa klientskeho profilu, API kľúčov a bezpečnostných nastavení.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/SettingsPage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "AGENCY SETUP: Konfigurácia Klientskej Zóny | NEXUS AGENCY",
    twitterDescription:
      "Správa klientskeho profilu, API kľúčov a bezpečnostných nastavení.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/SettingsPage-16x9.jpg`,
  },

  // 📑 8. PRÁVNE UZLY A CHYBA
  "/vop": {
    title: "OBCHODNÉ PODMIENKY & SLA GARANCIE | NEXUS AGENCY",
    description:
      "Všeobecné obchodné podmienky, zmluvné SLA lehoty dodania a licenčné práva B2B IT služieb Nexus Agency.",
    themeColor: "#39FF14",
    ogUrl: `${AGENCY_URL}/vop`,
    ogType: "website",
    ogTitle: "OBCHODNÉ PODMIENKY & SLA GARANCIE | NEXUS AGENCY",
    ogDescription:
      "Všeobecné obchodné podmienky, zmluvné SLA lehoty dodania a licenčné práva.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/homePage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "OBCHODNÉ PODMIENKY & SLA GARANCIE | NEXUS AGENCY",
    twitterDescription:
      "Všeobecné obchodné podmienky, zmluvné SLA lehoty dodania a licenčné práva.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/homePage-16x9.jpg`,
  },
  "/privacy": {
    title: "OCHRANA FIREMNÝCH DÁT & GDPR | NEXUS AGENCY",
    description:
      "Pravidlá ochrany osobných údajov a klientskych dát, NDA štandardy a kryptografická bezpečnosť v Nexus Agency.",
    themeColor: "#39FF14",
    ogUrl: `${AGENCY_URL}/privacy`,
    ogType: "website",
    ogTitle: "OCHRANA FIREMNÝCH DÁT & GDPR | NEXUS AGENCY",
    ogDescription:
      "Pravidlá ochrany osobných údajov, NDA štandardy a kryptografická bezpečnosť.",
    ogImage: `${CDN_BASE}/pagesMaster/16x9_desktop/homePage-16x9.jpg`,
    twitterCard: "summary_large_image",
    twitterTitle: "OCHRANA FIREMNÝCH DÁT & GDPR | NEXUS AGENCY",
    twitterDescription:
      "Pravidlá ochrany osobných údajov, NDA štandardy a kryptografická bezpečnosť.",
    twitterImage: `${CDN_BASE}/pagesMaster/16x9_desktop/homePage-16x9.jpg`,
  },
  "/404.html": {
    title: "404 TERMINAL ERROR | Uzol Nenájdený | NEXUS AGENCY",
    description:
      "Požadovaný uzol nebol v infraštruktúre agentúry lokalizovaný. Obnovte spojenie s hlavným terminálom.",
    themeColor: "#FF003C",
    ogUrl: `${AGENCY_URL}/404.html`,
    ogType: "website",
    ogTitle: "404 TERMINAL ERROR | Uzol Nenájdený | NEXUS AGENCY",
    ogDescription:
      "Požadovaný uzol nebol v infraštruktúre agentúry lokalizovaný.",
    ogImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
    twitterCard: "summary_large_image",
    twitterTitle: "404 TERMINAL ERROR | Uzol Nenájdený | NEXUS AGENCY",
    twitterDescription:
      "Požadovaný uzol nebol v infraštruktúre agentúry lokalizovaný.",
    twitterImage: `${CDN_BASE}/nexusAgency_BrandManifesto/nexus_agency_thumb_16x9.png`,
  },
};

// 🛠️ 9. AUTOMATICKÁ REGISTRÁCIA 18 B2B SLUŽIEB (/service/:slug)
const AGENCY_SERVICES_SEO = [
  {
    slug: "01-uiux-diagnostika-a-audit-webu",
    title: "01. UI/UX Diagnostika a Audit Webu | NEXUS AGENCY",
    description:
      "Hĺbkový PDF audit klientskeho webu. Presná identifikácia Memory Leakov, prečo návštevníci opúšťajú košík a návrh okamžitej chirurgickej nápravy.",
    themeColor: "#00FFFF",
    img: "servicesMaster/16x9_desktop/01-uiux-diagnostika-a-audit-webu-16x9.jpg",
  },
  {
    slug: "02-front-end-chirurgia-a-uprava-kodu",
    title: "02. Front-end Chirurgia a Úprava Kódu | NEXUS AGENCY",
    description:
      "Blesková oprava nefunkčného front-endu, odstránenie chýb responzivity na mobiloch a kódovanie čistých komponentov v Reacte a Tailwind CSS.",
    themeColor: "#39FF14",
    img: "servicesMaster/16x9_desktop/02-front-end-chirurgia-a-uprava-kodu-16x9.jpg",
  },
  {
    slug: "03-excel-diagnostika-a-organizacia-dat",
    title: "03. Excel Diagnostika a Organizácia Dát | NEXUS AGENCY",
    description:
      "Premena chaotických skladových zásob, faktúr a tabuliek na inteligentný, farebne kódovaný systém s automatickými vzorcami a dashboardmi.",
    themeColor: "#BF00FF",
    img: "servicesMaster/16x9_desktop/03-excel-diagnostika-a-organizacia-dat-16x9.jpg",
  },
  {
    slug: "04-virtualna-administrativa-a-prepis-dat",
    title: "04. Virtuálna Administratíva a Prepis Dát | NEXUS AGENCY",
    description:
      "Tichý asynchrónny back-office asistent. Jasne alokované hodinové bloky pre absolútne odstránenie byrokratického trenia a prepisovania údajov.",
    themeColor: "#0044FF",
    img: "servicesMaster/16x9_desktop/04-virtualna-administrativa-a-prepis-dat-16x9.jpg",
  },
  {
    slug: "05-uprava-textov-semanticka-dekompresia",
    title: "05. Úprava Textov (Sémantická Dekompresia) | NEXUS AGENCY",
    description:
      "Odstránenie balastu a vaty z firemných textov, e-mailov a prezentácií. Transformácia nečitateľného šumu na úderné, sémanticky čisté správy.",
    themeColor: "#00FFFF",
    img: "servicesMaster/16x9_desktop/05-uprava-textov-semanticka-dekompresia-16x9.jpg",
  },
  {
    slug: "06-pisanie-prispevkov-a-predajnych-skriptov",
    title: "06. Písanie Príspevkov a Predajných Skriptov | NEXUS AGENCY",
    description:
      "Písanie príspevkov pre LinkedIn, Facebook a e-mailing založených na princípoch Trojan Horse marketingu a neuromarketingovom údere na bolesť klienta.",
    themeColor: "#FF1493",
    img: "servicesMaster/16x9_desktop/06-pisanie-prispevkov-a-predajnych-skriptov-16x9.jpg",
  },
  {
    slug: "07-ghostwriting-tvorba-e-bookov",
    title: "07. Ghostwriting (Tvorba E-bookov a Príručiek) | NEXUS AGENCY",
    description:
      "Kompletné spísanie odbornej publikácie, Whitepaperu alebo predajného E-booku na kľúč podľa vašich hrubých myšlienok, poznámok alebo nahrávok.",
    themeColor: "#FFEB3B",
    img: "servicesMaster/16x9_desktop/07-ghostwriting-tvorba-e-bookov-16x9.jpg",
  },
  {
    slug: "08-dynamicky-strih-videi-shorts-reels",
    title: "08. Dynamický Strih Krátkych Videí (Shorts / Reels) | NEXUS AGENCY",
    description:
      "Dynamická postprodukcia vertikálnych videí do 60 sekúnd pre TikTok, IG Reels a YT Shorts. Kinetické titulky, zvukové efekty a agresívny rytmus.",
    themeColor: "#FF003C",
    img: "servicesMaster/16x9_desktop/08-dynamicky-strih-videi-shorts-reels-16x9.jpg",
  },
  {
    slug: "09-codm-zombies-takticky-manual",
    title: "09. CoDM Zombies - Taktický Manuál & Support | NEXUS AGENCY",
    description:
      "Kompletný herný a taktický sprievodca na kľúč pre komunity a tímy. Speedrun stratégie, loadouty, kalkulácie poškodenia a riešenie bossov.",
    themeColor: "#FF003C",
    img: "servicesMaster/16x9_desktop/09-codm-zombies-takticky-manual-16x9.jpg",
  },
  {
    slug: "10-b2b-licencia-ffvii-ultimate-guide",
    title: "10. B2B Licencia - FFVII Ultimate Guide | NEXUS AGENCY",
    description:
      "Odomknutie masívnej komerčnej B2B licencie pre herné e-ziny a portály: 300+ profesionálnych videí a sémantických textov FFVII.",
    themeColor: "#39FF14",
    img: "servicesMaster/16x9_desktop/10-b2b-licencia-ffvii-ultimate-guide-16x9.jpg",
  },
  {
    slug: "11-b2b-licencia-ffviii-ultimate-guide",
    title: "11. B2B Licencia - FFVIII Ultimate Guide | NEXUS AGENCY",
    description:
      "B2B komerčná licencia pre herné portály: kompletný sprievodca hrou Final Fantasy VIII, Junction systémom, kartovou minihrou Triple Triad a bossmi.",
    themeColor: "#8A2BE2",
    img: "servicesMaster/16x9_desktop/11-b2b-licencia-ffviii-ultimate-guide-16x9.jpg",
  },
  {
    slug: "12-trinity-apps-rezervacia-kapacity",
    title: "12. Trinity Apps - Rezervácia Vývojovej Kapacity | NEXUS AGENCY",
    description:
      "Rezervácia vývojárskeho slotu pre stavbu autonómnej multiplatformovej aplikácie na kľúč (Web PWA, Mobile, Desktop Electron) v kánone V20.",
    themeColor: "#FFFFFF",
    img: "servicesMaster/16x9_desktop/12-trinity-apps-rezervacia-kapacity-16x9.jpg",
  },
  {
    slug: "13-nexus-franchise-license-b2b-enterprise",
    title: "13. B2B Enterprise - Nexus Franchise License | NEXUS AGENCY",
    description:
      "Kompletné naklonovanie ekosystému OS Genesis (kód, databázy, 16 dimenzií, e-shop) do vašej vlastnej infraštruktúry pod vašou vlastnou značkou.",
    themeColor: "#FFD700",
    img: "servicesMaster/16x9_desktop/13-nexus-franchise-license-b2b-enterprise-16x9.jpg",
  },
  {
    slug: "14-videos-media-explainer-a-shorts-architektura",
    title: "14. Videos Media Explainer & Shorts Architektúra | NEXUS AGENCY",
    description:
      "Produkcia vysokokonverzných 16:9 Explainer videí a 9:16 vertikálnych Shorts pre maximálny organický aj platený dosah.",
    themeColor: "#FFD700",
    img: "servicesMaster/JS-SK_img-desktop-16x9-clean/INZERAT-14_VIDEOS-MEDIA-EXPLAINER-A-SHORTS_desktop-16x9-clean.jpg",
  },
  {
    slug: "15-audios-media-podmazy-a-binauralne-tracky",
    title: "15. Audios Media Podmazy & Binaurálne Tracky | NEXUS AGENCY",
    description:
      "Tvorba pohlcujúcich 180-sekundových zvukov a binaurálnych podmazov pre hlbokú prácu, meditáciu alebo podklad do reklamných videí.",
    themeColor: "#FFD700",
    img: "servicesMaster/JS-SK_img-desktop-16x9-clean/INZERAT-15_AUDIOS-MEDIA-A-AI-AUDIO-TRACKS_desktop-16x9-clean.jpg",
  },
  {
    slug: "16-images-media-grafika-a-bot-avatary",
    title: "16. Images Media Grafika & Bot Avatary | NEXUS AGENCY",
    description:
      "Generovanie a chirurgické úpravy 21 CyberTech Bot Avatarov a značkových vizuálov pre váš ekosystém.",
    themeColor: "#FFD700",
    img: "servicesMaster/JS-SK_img-desktop-16x9-clean/INZERAT-16_IMAGES-MEDIA-A-20X-BOT-AVATARS_desktop-16x9-clean.jpg",
  },
  {
    slug: "17-documents-media-inzinierske-reporty",
    title: "17. Documents Media Inžinierske Reporty | NEXUS AGENCY",
    description:
      "Kompilácia a vizuálna úprava 69x PDF kódexov, technických manuálov a inžinierskych reportov.",
    themeColor: "#FFD700",
    img: "servicesMaster/JS-SK_img-desktop-16x9-clean/INZERAT-17_DOCUMENTS-MEDIA-A-INZINIERSKE-REPORTY_desktop-16x9-clean.jpg",
  },
  {
    slug: "18-apps-media-cloud-konfiguracie-a-sysadmin",
    title: "18. Apps Media Cloud Konfigurácie & Sysadmin | NEXUS AGENCY",
    description:
      "Nasadenie aplikácií na Vercel, Supabase backend konfigurácia a prípadná kompilácia PWA/EXE aplikácií.",
    themeColor: "#FFD700",
    img: "servicesMaster/JS-SK_img-desktop-16x9-clean/INZERAT-18_APPS-MEDIA-A-WAITLIST-ALOKACIA_desktop-16x9-clean.jpg",
  },
];

AGENCY_SERVICES_SEO.forEach((srv) => {
  const fullImg = `${CDN_BASE}/${srv.img}`;
  const fullUrl = `${AGENCY_URL}/service/${srv.slug}`;
  SEO_REGISTRY[`/service/${srv.slug}`] = {
    title: srv.title,
    description: srv.description,
    themeColor: srv.themeColor,
    ogUrl: fullUrl,
    ogType: "website",
    ogTitle: srv.title,
    ogDescription: srv.description,
    ogImage: fullImg,
    twitterCard: "summary_large_image",
    twitterTitle: srv.title,
    twitterDescription: srv.description,
    twitterImage: fullImg,
  };
});

export default SEO_REGISTRY;
