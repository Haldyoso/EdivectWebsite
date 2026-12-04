/**
 * Joins the language-independent facts in shared.ts to one locale's strings and
 * hands the sections the same array shapes they consumed when the site was
 * English-only. Server-side and pure, so each page pays for it once at build.
 */
import {
  examplesPath,
  featuresPath,
  homePath,
  privacyPath,
  termsPath,
  type Lang,
} from "@/lib/i18n";
import { site } from "@/lib/site";
import { de } from "@/lib/content/de";
import { en } from "@/lib/content/en";
import { sk } from "@/lib/content/sk";
import {
  benefitIcons,
  benefitIds,
  compareColumns,
  compareRowIds,
  compareValues,
  galleryIds,
  galleryImages,
  gridIcons,
  gridIds,
  heroImage,
  homeFaqIds,
  navIds,
  shortcutIds,
  shortcutKeys,
  showcaseIds,
  showcaseImages,
  stepIds,
} from "@/lib/content/shared";
import type {
  Benefit,
  CompareRow,
  Copy,
  Faq,
  FaqId,
  FooterColumn,
  GalleryItem,
  GridFeature,
  NavItem,
  Screenshot,
  Shortcut,
  ShowcaseFeature,
  Step,
} from "@/types";

const dictionaries: Record<Lang, Copy> = { en, sk, de };

export function getCopy(lang: Lang): Copy {
  return dictionaries[lang];
}

export { compareColumns };

export interface SiteContent {
  copy: Copy;
  nav: NavItem[];
  hero: { screenshot: Screenshot; chips: string[] };
  benefits: Benefit[];
  showcase: ShowcaseFeature[];
  steps: Step[];
  gridFeatures: GridFeature[];
  compareRows: CompareRow[];
  gallery: GalleryItem[];
  shortcuts: Shortcut[];
  /** The questions on the home page. */
  faqs: Faq[];
  /** The rest, shown on /features. */
  techFaqs: Faq[];
  footerColumns: FooterColumn[];
}

export function getContent(lang: Lang): SiteContent {
  const copy = dictionaries[lang];

  return {
    copy,

    // Full paths, not bare anchors: the bar shows them on every page.
    nav: navIds.map((id) => ({
      label: copy.nav[id],
      href:
        id === "features"
          ? featuresPath(lang)
          : id === "examples"
            ? examplesPath(lang)
            : `${homePath(lang)}#faq`,
    })),

    hero: {
      screenshot: { src: heroImage, alt: copy.hero.screenshotAlt },
      chips: [...copy.hero.chips],
    },

    benefits: benefitIds.map((id) => ({
      icon: benefitIcons[id],
      ...copy.benefits[id],
    })),

    // No icon here — see the note on ShowcaseFeature.
    showcase: showcaseIds.map((id) => ({
      id,
      name: copy.showcase.items[id].name,
      short: copy.showcase.items[id].short,
      description: copy.showcase.items[id].description,
      screenshot: { src: showcaseImages[id], alt: copy.showcase.items[id].alt },
    })),

    steps: stepIds.map((id) => copy.howItWorks.steps[id]),

    gridFeatures: gridIds.map((id) => ({
      icon: gridIcons[id],
      ...copy.featureGrid.items[id],
    })),

    compareRows: compareRowIds.map((id) => ({
      label: copy.compare.rows[id],
      ...compareValues[id],
    })),

    /*
     * Caption and alt carry the same sentence: the gallery card's aria-label
     * already announces the caption, so <Screenshot decorative> hides the image
     * from assistive tech and nothing is read twice.
     */
    gallery: galleryIds.map((id) => ({
      title: copy.gallery.items[id].title,
      caption: copy.gallery.items[id].caption,
      screenshot: {
        src: galleryImages[id],
        alt: copy.gallery.items[id].caption,
      },
    })),

    shortcuts: shortcutIds.map((id) => ({
      label: copy.shortcuts.items[id],
      keys: shortcutKeys[id],
    })),

    faqs: homeFaqIds.map((id) => copy.faq.items[id]),
    techFaqs: (Object.keys(copy.faq.items) as FaqId[])
      .filter((id) => !homeFaqIds.includes(id))
      .map((id) => copy.faq.items[id]),

    footerColumns: buildFooterColumns(lang, copy),
  };
}

function buildFooterColumns(lang: Lang, copy: Copy): FooterColumn[] {
  const l = copy.footer.links;
  const home = homePath(lang);
  const features = featuresPath(lang);

  return [
    {
      title: copy.footer.columns.product,
      links: [
        { label: l.features, href: features },
        { label: l.compare, href: `${features}#compare` },
        { label: l.download, href: `${home}#download` },
      ],
    },
    {
      title: copy.footer.columns.resources,
      links: [
        { label: l.examples, href: examplesPath(lang) },
        { label: l.faq, href: `${home}#faq` },
        { label: l.shortcuts, href: `${features}#shortcuts` },
        { label: l.privacy, href: privacyPath(lang) },
        { label: l.terms, href: termsPath(lang) },
      ],
    },
    {
      title: copy.footer.columns.connect,
      links: [
        { label: l.contact, href: `mailto:${site.contact.general}` },
        { label: l.support, href: `mailto:${site.contact.support}` },
        { label: l.licensing, href: `mailto:${site.contact.licensing}` },
        { label: l.issues, href: site.issuesUrl, external: true },
      ],
    },
  ];
}
