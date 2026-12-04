import type { Lang } from "@/lib/i18n";

/**
 * The examples page: Edivect Geometry episodes, the series' channels, weekly
 * compilations and sample files.
 *
 * An episode is listed only once its video is public (YouTube Shorts,
 * Instagram, TikTok). Files live in public/examples/; the project (.smpj) is
 * the 16:9 drawing built from native Edivect objects, opened in the app with
 * Ctrl+O. Episode titles stay in English, like the videos.
 */

type L = Record<Lang, string>;

export type CategoryId =
  | "mechanisms"
  | "gears"
  | "curves"
  | "compass"
  | "drafting"
  | "patterns"
  | "physics";

export const categories: Record<CategoryId, L> = {
  mechanisms: { en: "Mechanisms", sk: "Mechanizmy", de: "Mechanismen" },
  gears: { en: "Gears & drives", sk: "Ozubenie a pohony", de: "Verzahnung & Antriebe" },
  curves: { en: "Curves", sk: "Krivky", de: "Kurven" },
  compass: { en: "Compass & ruler", sk: "Kružidlo a pravítko", de: "Zirkel & Lineal" },
  drafting: { en: "Technical drawing", sk: "Technické kreslenie", de: "Technisches Zeichnen" },
  patterns: { en: "Patterns", sk: "Vzory", de: "Muster" },
  physics: { en: "Physics", sk: "Fyzika", de: "Physik" },
};

export interface Episode {
  /** Episode number, also the page anchor (#geometry-01). */
  n: number;
  title: string;
  category: CategoryId;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** File stem in public/examples/geometry/ (.smpj and .jpg). */
  stem: string;
  /** Size of the .smpj in kB, shown next to the download. */
  kb: number;
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  summary: L;
}

export const episodes: Episode[] = [
  {
    n: 1,
    title: "Why gear teeth aren't round",
    category: "gears",
    date: "2026-12-02",
    stem: "edivect-geometry-01-involute-gear",
    kb: 145,
    youtube: "https://youtube.com/shorts/o5-26_1p5Eg",
    instagram: "https://www.instagram.com/p/DgeoJcZR_Jh/",
    tiktok: "https://www.tiktok.com/@edivect/video/7714976969049345302",
    summary: {
      en: "Every gear flank is an involute – the end of a taut string unwinding from a circle – so teeth always touch on one straight line at 20°.",
      sk: "Každý bok zuba je evolventa – koniec napnutého vlákna odvíjaného z kružnice –, preto sa zuby vždy dotýkajú na jednej priamke pod uhlom 20°.",
      de: "Jede Zahnflanke ist eine Evolvente – das Ende eines straff abgewickelten Fadens –, deshalb berühren sich die Zähne immer auf einer Geraden unter 20°.",
    },
  },
  {
    n: 2,
    title: "The shape that drills square holes",
    category: "curves",
    date: "2026-12-03",
    stem: "edivect-geometry-02-reuleaux-triangle",
    kb: 97,
    youtube: "https://www.youtube.com/shorts/dDJNkmKFrNo",
    instagram: "https://www.instagram.com/p/DgfzAMvxo8y/",
    tiktok: "https://www.tiktok.com/@edivect/video/7715151852290968834",
    summary: {
      en: "The Reuleaux triangle has the same width in every direction, so it turns inside a square while touching all four sides – one corner sweeps almost the whole square.",
      sk: "Reuleauxov trojuholník má rovnakú šírku v každom smere, preto sa otáča v štvorci a dotýka sa všetkých štyroch strán – jeden roh opíše takmer celý štvorec.",
      de: "Das Reuleaux-Dreieck hat in jeder Richtung dieselbe Breite, dreht sich deshalb im Quadrat und berührt alle vier Seiten – eine Ecke überstreicht fast das ganze Quadrat.",
    },
  },
  {
    n: 3,
    title: "How every letter on your screen is drawn",
    category: "curves",
    date: "2026-12-04",
    stem: "edivect-geometry-03-bezier-curve",
    kb: 204,
    youtube: "https://www.youtube.com/shorts/9CFClzqQJ_g",
    instagram: "https://www.instagram.com/p/Dgh1YYdx1BB/",
    tiktok: "https://www.tiktok.com/@edivect/video/7715442700408884502",
    summary: {
      en: "Four points, three lines and one fraction t: de Casteljau's construction draws a cubic Bézier curve. Every letter in your fonts is a chain of them – this S is 38 curves.",
      sk: "Štyri body, tri úsečky a jeden pomer t: de Casteljauova konštrukcia nakreslí kubickú Bézierovu krivku. Každé písmeno v tvojich fontoch je ich reťaz – toto S má 38 kriviek.",
      de: "Vier Punkte, drei Strecken und ein Verhältnis t: Die Konstruktion von de Casteljau zeichnet eine kubische Bézierkurve. Jeder Buchstabe deiner Schriften ist eine Kette davon – dieses S besteht aus 38 Kurven.",
    },
  },
];

export type ChannelId = "youtube" | "linkedin" | "instagram" | "tiktok";

export interface Channel {
  id: ChannelId;
  name: string;
  handle: string;
  /** A channel without a URL is not shown. */
  url?: string;
  text: L;
  primary?: boolean;
}

export const channels: Channel[] = [
  {
    id: "youtube",
    name: "YouTube",
    handle: "@edivect",
    url: "https://www.youtube.com/@edivect",
    primary: true,
    text: {
      en: "A short every day, a compilation every Sunday",
      sk: "Shorts denne, kompilácia každú nedeľu",
      de: "Täglich ein Short, sonntags eine Zusammenfassung",
    },
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Edivect",
    url: "https://www.linkedin.com/company/edivect/",
    text: {
      en: "The weekly compilation for engineers",
      sk: "Týždenná kompilácia pre inžinierov",
      de: "Die Wochenzusammenfassung für Ingenieure",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@edivect.app",
    url: "https://www.instagram.com/edivect.app/",
    text: { en: "Reels every day", sk: "Reels denne", de: "Täglich Reels" },
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@edivect",
    url: "https://www.tiktok.com/@edivect",
    text: { en: "Short videos every day", sk: "Krátke videá denne", de: "Täglich kurze Videos" },
  },
];

export interface Compilation {
  from: number;
  to: number;
  date: string;
  youtube: string;
  linkedin?: string;
}

/** Sunday 16:9 compilations; the section is hidden while this is empty. */
export const compilations: Compilation[] = [];

export type PreviewKind = "pdf-pair" | "report" | "task" | "vector" | "project" | "table";

export interface SampleLink {
  label: L;
  href: string;
  /** Opens in a new tab (HTML) instead of downloading. */
  open?: boolean;
  primary?: boolean;
}

/** A featured sample told as input → Edivect feature → result. */
export interface SampleStory {
  input: { preview: PreviewKind; label: L };
  feature: { preview: PreviewKind; label: L };
  title: L;
  text: L;
  links: SampleLink[];
}

export const stories: SampleStory[] = [
  {
    input: {
      preview: "pdf-pair",
      label: {
        en: "Two revisions of one PDF drawing",
        sk: "Dve revízie jedného PDF výkresu",
        de: "Zwei Revisionen einer PDF-Zeichnung",
      },
    },
    feature: {
      preview: "report",
      label: { en: "Drawing comparison", sk: "Porovnanie výkresov", de: "Zeichnungsvergleich" },
    },
    title: {
      en: "What changed between the revisions?",
      sk: "Čo sa medzi revíziami zmenilo?",
      de: "Was hat sich zwischen den Revisionen geändert?",
    },
    text: {
      en: "Edivect reads the dimensions and texts straight from both PDFs and saves the differences as one HTML page: added, removed and changed, side by side.",
      sk: "Edivect prečíta kóty a texty priamo z oboch PDF a rozdiely uloží ako jednu HTML stránku: pridané, odstránené a zmenené vedľa seba.",
      de: "Edivect liest Maße und Texte direkt aus beiden PDFs und speichert die Unterschiede als eine HTML-Seite: hinzugefügt, entfernt und geändert, nebeneinander.",
    },
    links: [
      {
        label: { en: "Open the report", sk: "Otvoriť protokol", de: "Bericht öffnen" },
        href: "/sample/drawing-comparison-report.html",
        open: true,
        primary: true,
      },
    ],
  },
];

/** Every sample file, newest first; shown as a compact list under the stories. */
export interface SampleFile {
  format: string;
  title: L;
  text: L;
  feature: L;
  size: string;
  href: string;
  open?: boolean;
}

export const files: SampleFile[] = [
  {
    format: "HTML",
    title: {
      en: "Drawing comparison report",
      sk: "Protokol porovnania výkresov",
      de: "Bericht zum Zeichnungsvergleich",
    },
    text: {
      en: "Revisions C and D of an A0 drawing compared in Edivect.",
      sk: "Revízie C a D výkresu A0 porovnané v Edivecte.",
      de: "Revisionen C und D einer A0-Zeichnung, in Edivect verglichen.",
    },
    feature: { en: "Drawing comparison", sk: "Porovnanie výkresov", de: "Zeichnungsvergleich" },
    size: "",
    href: "/sample/drawing-comparison-report.html",
    open: true,
  },
];

export interface ExamplesCopy {
  title: string;
  description: string;
  intro: string;
  back: string;
  follow: string;
  followAction: string;
  latest: string;
  episode: string;
  download: string;
  howToOpen: string;
  watchOn: string;
  allEpisodes: string;
  search: string;
  searchPlaceholder: string;
  all: string;
  newest: string;
  oldest: string;
  sort: string;
  count: (shown: number, total: number) => string;
  empty: string;
  soon: string;
  compilations: string;
  compilationsText: string;
  samplesTitle: string;
  samplesText: string;
  stepInput: string;
  stepFeature: string;
  stepResult: string;
  allFiles: string;
  open: string;
  ctaTitle: string;
  getApp: string;
  /** The Edivect Geometry band on the home page. */
  home: {
    title: string;
    text: string;
    all: string;
    next: (n: number) => string;
    nextText: string;
    samplesText: string;
  };
}

const copy: Record<Lang, ExamplesCopy> = {
  en: {
    title: "Examples & drawings",
    description:
      "Edivect Geometry drawings and sample files to download and open in Edivect – every line stays an editable object.",
    intro:
      "Every drawing here is built from native Edivect objects. Download it, open it with Ctrl+O and move any point, arc or dimension.",
    back: "Back to the home page",
    follow: "Follow Edivect Geometry",
    followAction: "Follow",
    latest: "Latest episode",
    episode: "Episode",
    download: "Download drawing",
    howToOpen: "Open in Edivect with Ctrl+O.",
    watchOn: "Watch on",
    allEpisodes: "All episodes",
    search: "Search episodes",
    searchPlaceholder: "Search: gears, ellipse, golden ratio…",
    all: "All",
    newest: "Newest first",
    oldest: "From the first",
    sort: "Sort",
    count: (s, t) => `${s} of ${t} ${t === 1 ? "episode" : "episodes"}`,
    empty: "Nothing found. Try another topic or word.",
    soon: "A new episode every day.",
    compilations: "Weekly compilations",
    compilationsText: "Every Sunday, seven episodes in one 16:9 video on YouTube and LinkedIn.",
    samplesTitle: "Sample files",
    samplesText: "What Edivect makes from a drawing, ready to open without installing anything.",
    stepInput: "Input",
    stepFeature: "Edivect",
    stepResult: "Result",
    allFiles: "All files",
    open: "Open",
    ctaTitle: "Open a drawing and change it yourself",
    getApp: "Get Edivect – free for personal use",
    home: {
      title: "One construction a day. The drawing is yours.",
      text: "Short videos on pure geometry and mechanical engineering. Every line, arc and dimension is a native Edivect object – open the drawing with Ctrl+O and change it.",
      all: "All episodes and drawings",
      next: (n) => `Nº ${n} is coming`,
      nextText: "A new episode every day.",
      samplesText: "PDF revision comparison as an HTML report, and more.",
    },
  },
  sk: {
    title: "Príklady a výkresy",
    description:
      "Výkresy zo série Edivect Geometry a ukážkové súbory na stiahnutie a otvorenie v Edivecte – každá čiara ostáva upraviteľným objektom.",
    intro:
      "Každý výkres tu je postavený z natívnych objektov Edivectu. Stiahni ho, otvor cez Ctrl+O a posuň ktorýkoľvek bod, oblúk či kótu.",
    back: "Späť na úvodnú stránku",
    follow: "Sleduj sériu Edivect Geometry",
    followAction: "Sledovať",
    latest: "Najnovší diel",
    episode: "Diel",
    download: "Stiahnuť výkres",
    howToOpen: "V Edivecte otvoríš cez Ctrl+O.",
    watchOn: "Pozrieť na",
    allEpisodes: "Všetky diely",
    search: "Hľadať diel",
    searchPlaceholder: "Hľadať: ozubenie, elipsa, zlatý rez…",
    all: "Všetko",
    newest: "Najnovšie",
    oldest: "Od prvého",
    sort: "Zoradiť",
    count: (s, t) => `${s} z ${t} ${t === 1 ? "dielu" : "dielov"}`,
    empty: "Nič sa nenašlo. Skús inú tému alebo slovo.",
    soon: "Nový diel každý deň.",
    compilations: "Týždenné kompilácie",
    compilationsText: "Každú nedeľu sedem dielov v jednom videu 16:9 na YouTube a LinkedIne.",
    samplesTitle: "Ukážkové súbory",
    samplesText: "Čo Edivect urobí z výkresu, pripravené na otvorenie bez inštalácie.",
    stepInput: "Vstup",
    stepFeature: "Edivect",
    stepResult: "Výsledok",
    allFiles: "Všetky súbory",
    open: "Otvoriť",
    ctaTitle: "Otvor výkres a uprav ho sám",
    getApp: "Stiahnuť Edivect – zadarmo na osobné použitie",
    home: {
      title: "Každý deň jedna konštrukcia. Výkres si stiahneš.",
      text: "Krátke videá o čistej geometrii a strojárstve. Každá čiara, oblúk aj kóta je natívny objekt Edivectu – výkres otvoríš cez Ctrl+O a upravíš.",
      all: "Všetky diely a výkresy",
      next: (n) => `Nº ${n} už čoskoro`,
      nextText: "Nový diel každý deň.",
      samplesText: "Porovnanie revízií PDF ako HTML report a ďalšie.",
    },
  },
  de: {
    title: "Beispiele & Zeichnungen",
    description:
      "Zeichnungen aus Edivect Geometry und Beispieldateien zum Herunterladen und Öffnen in Edivect – jede Linie bleibt ein bearbeitbares Objekt.",
    intro:
      "Jede Zeichnung hier besteht aus nativen Edivect-Objekten. Laden Sie sie herunter, öffnen Sie sie mit Strg+O und verschieben Sie jeden Punkt, Bogen oder jede Bemaßung.",
    back: "Zurück zur Startseite",
    follow: "Edivect Geometry folgen",
    followAction: "Folgen",
    latest: "Neueste Folge",
    episode: "Folge",
    download: "Zeichnung herunterladen",
    howToOpen: "In Edivect mit Strg+O öffnen.",
    watchOn: "Ansehen auf",
    allEpisodes: "Alle Folgen",
    search: "Folgen durchsuchen",
    searchPlaceholder: "Suchen: Verzahnung, Ellipse, Goldener Schnitt…",
    all: "Alle",
    newest: "Neueste zuerst",
    oldest: "Ab der ersten",
    sort: "Sortieren",
    count: (s, t) => `${s} von ${t} ${t === 1 ? "Folge" : "Folgen"}`,
    empty: "Nichts gefunden. Versuchen Sie ein anderes Thema oder Wort.",
    soon: "Jeden Tag eine neue Folge.",
    compilations: "Wochenzusammenfassungen",
    compilationsText: "Jeden Sonntag sieben Folgen in einem 16:9-Video auf YouTube und LinkedIn.",
    samplesTitle: "Beispieldateien",
    samplesText: "Was Edivect aus einer Zeichnung macht, ohne Installation zu öffnen.",
    stepInput: "Eingabe",
    stepFeature: "Edivect",
    stepResult: "Ergebnis",
    allFiles: "Alle Dateien",
    open: "Öffnen",
    ctaTitle: "Zeichnung öffnen und selbst ändern",
    getApp: "Edivect holen – kostenlos für den privaten Gebrauch",
    home: {
      title: "Jeden Tag eine Konstruktion. Die Zeichnung gehört dir.",
      text: "Kurze Videos über reine Geometrie und Maschinenbau. Jede Linie, jeder Bogen und jede Bemaßung ist ein natives Edivect-Objekt – Zeichnung mit Strg+O öffnen und ändern.",
      all: "Alle Folgen und Zeichnungen",
      next: (n) => `Nº ${n} kommt bald`,
      nextText: "Jeden Tag eine neue Folge.",
      samplesText: "PDF-Revisionsvergleich als HTML-Bericht und mehr.",
    },
  },
};

export function getExamplesCopy(lang: Lang): ExamplesCopy {
  return copy[lang];
}

/** 2026-12-02 → "2. 12. 2026" / "Dec 2, 2026" / "2.12.2026", without time zones. */
export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (lang === "en") {
    const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
    return `${mon} ${d}, ${y}`;
  }
  return lang === "sk" ? `${d}. ${m}. ${y}` : `${d}.${m}.${y}`;
}
