import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SkipLink } from "@/components/layout/skip-link";
import { Benefits } from "@/components/sections/benefits";
import { DownloadCta } from "@/components/sections/download-cta";
import { Faq } from "@/components/sections/faq";
import { FeatureShowcase } from "@/components/sections/feature-showcase";
import { GeometryStrip } from "@/components/sections/geometry-strip";
import { Hero } from "@/components/sections/hero";
import { getContent } from "@/lib/content";
import { homeShowcaseIds } from "@/lib/content/shared";
import { featuresPath, homePath, langs, type Lang } from "@/lib/i18n";
import { faqPageJsonLd, softwareApplicationJsonLd } from "@/lib/structured-data";

/**
 * The landing page itself. All three locale routes render this and differ only
 * in the Lang they hand it, so a section added here appears in every language
 * or in none — there is no per-language page to forget.
 *
 * Short on purpose: the claim and its live proof, why it matters in one band,
 * the three strongest capabilities, Edivect Geometry, the questions and the
 * download. The whole toolkit, the comparison and the keys live on /features.
 */
export function Landing({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const { copy } = content;

  const langPaths = Object.fromEntries(
    langs.map((l) => [l, homePath(l)]),
  ) as Record<Lang, string>;

  return (
    <div data-page-root className="page">
      <SkipLink label={copy.ui.skipToContent} />
      <Navbar lang={lang} copy={copy} nav={content.nav} langPaths={langPaths} />

      {/* tabIndex -1 so the skip link actually moves focus here, not just scroll. */}
      <main id="top" tabIndex={-1} className="focus:outline-none">
        <Hero copy={copy} lang={lang} chips={content.hero.chips} />
        <Benefits benefits={content.benefits} label={copy.ui.benefitsLabel} />
        <FeatureShowcase
          heading={copy.showcase.heading}
          features={content.showcase.filter((f) => homeShowcaseIds.includes(f.id))}
          lang={lang}
          sampleLabel={copy.demo.sampleLabel}
          more={{ label: copy.featuresPage.more, href: featuresPath(lang) }}
        />
        <GeometryStrip lang={lang} />
        <Faq heading={copy.faq.heading} faqs={content.faqs} />
        <DownloadCta copy={copy} lang={lang} />
      </main>

      <Footer lang={lang} copy={copy} columns={content.footerColumns} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationJsonLd(lang)),
        }}
      />
      {/*
       * FAQPage is emitted here and not in the layout: the markup has to match
       * question-and-answer text the page actually shows, which only this page
       * does.
       */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(lang, content.faqs)) }}
      />
    </div>
  );
}
