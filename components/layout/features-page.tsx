import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SkipLink } from "@/components/layout/skip-link";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { DownloadCta } from "@/components/sections/download-cta";
import { Faq } from "@/components/sections/faq";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { FeatureShowcase } from "@/components/sections/feature-showcase";
import { Shortcuts } from "@/components/sections/shortcuts";
import { getContent } from "@/lib/content";
import { featuresPath, homePath, langs, type Lang } from "@/lib/i18n";
import { faqPageJsonLd } from "@/lib/structured-data";

/**
 * /features: everything the home page leaves out so it can stay short. All
 * five showcase items, the whole toolkit, the comparison, the keys and the
 * technical questions, then the same download section as the home page.
 */
export function FeaturesPage({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const { copy } = content;
  const page = copy.featuresPage;

  const langPaths = Object.fromEntries(
    langs.map((l) => [l, featuresPath(l)]),
  ) as Record<Lang, string>;

  return (
    <div data-page-root className="page">
      <SkipLink label={copy.ui.skipToContent} />
      <Navbar
        lang={lang}
        copy={copy}
        nav={content.nav}
        langPaths={langPaths}
        showSections={false}
      />

      <main id="top" tabIndex={-1} className="focus:outline-none">
        <header className="wrap features-hero">
          <Link
            href={homePath(lang)}
            className="inline-flex items-center gap-2 rounded-md text-sm text-fg-muted transition-colors duration-[120ms] hover:text-fg"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {page.back}
          </Link>
          <h1 className="h-section mt-6">{page.title}</h1>
          <p className="lede">{page.intro}</p>
        </header>

        <FeatureShowcase
          heading={copy.showcase.heading}
          features={content.showcase}
          lang={lang}
          sampleLabel={copy.demo.sampleLabel}
        />
        <FeatureGrid heading={copy.featureGrid.heading} features={content.gridFeatures} />
        <ComparisonTable copy={copy} rows={content.compareRows} />
        <Shortcuts heading={copy.shortcuts.heading} shortcuts={content.shortcuts} />
        <Faq
          heading={{ overline: copy.faq.heading.overline, title: page.techFaq }}
          faqs={content.techFaqs}
        />
        <DownloadCta copy={copy} lang={lang} />
      </main>

      <Footer lang={lang} copy={copy} columns={content.footerColumns} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageJsonLd(lang, content.techFaqs)),
        }}
      />
    </div>
  );
}
