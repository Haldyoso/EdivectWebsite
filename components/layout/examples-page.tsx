import { ArrowLeft, ArrowRight, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

import { ChannelIcon } from "@/components/examples/channel-icon";
import { EpisodeArchive, WatchLinks } from "@/components/examples/episode-archive";
import { SamplePreview } from "@/components/examples/sample-preview";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PageBackdrop } from "@/components/layout/page-backdrop";
import { SkipLink } from "@/components/layout/skip-link";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/content";
import {
  categories,
  channels,
  compilations,
  episodes,
  files,
  formatDate,
  getExamplesCopy,
  stories,
} from "@/lib/examples";
import { examplesPath, homePath, langs, type Lang } from "@/lib/i18n";
import { basePath } from "@/lib/site";

const href = (path: string) => (path.startsWith("/") ? `${basePath}${path}` : path);

export function ExamplesPage({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const copy = getExamplesCopy(lang);
  const langPaths = Object.fromEntries(
    langs.map((locale) => [locale, examplesPath(locale)]),
  ) as Record<Lang, string>;
  const latest = [...episodes].sort((a, b) => b.n - a.n)[0];
  const live = channels.filter((c) => c.url);

  return (
    <div data-page-root className="relative min-h-screen overflow-x-hidden">
      <PageBackdrop />
      <SkipLink label={content.copy.ui.skipToContent} />
      <Navbar
        lang={lang}
        copy={content.copy}
        nav={content.nav}
        langPaths={langPaths}
        showSections={false}
      />

      <main id="top" tabIndex={-1} className="xs relative z-1 focus:outline-none">
        {/* ---------------------------------------------------------- hero */}
        <section className="xs-hero xs-wrap" aria-labelledby="xs-title">
          <div>
            <Button asChild variant="ghost" size="sm">
              <Link href={homePath(lang)}>
                <ArrowLeft aria-hidden="true" className="size-4" />
                {copy.back}
              </Link>
            </Button>
            <h1 id="xs-title">{copy.title}</h1>
            <p className="xs-lede">{copy.intro}</p>

            {live.length > 0 && (
              <>
                <h2 className="xs-follow">{copy.follow}</h2>
                <ul className="xs-channels">
                  {live.map((c) => (
                    <li key={c.id}>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener"
                        className={c.primary ? "is-primary" : undefined}
                      >
                        <ChannelIcon id={c.id} className="size-7" />
                        <span>
                          <b>{c.name}</b> <span className="xs-handle">{c.handle}</span>
                          <small>{c.text[lang]}</small>
                        </span>
                        <span className="xs-go">{copy.followAction}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {latest && (
            <div className="xs-stage">
              <article className="xs-latest sheet slab" aria-labelledby="xs-latest-title">
                <span className="sel" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i className="on" />
                  <i />
                  <i />
                  <i />
                  <b />
                </span>
                {/* Plain <img> with basePath: images are unoptimized, see components/ui/screenshot.tsx. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${basePath}/examples/geometry/${latest.stem}.jpg`}
                  alt=""
                  width={540}
                  height={960}
                />
                <div>
                  <p className="xs-badge">{copy.latest}</p>
                  <p className="xs-num">
                    {copy.episode} Nº {latest.n} · {categories[latest.category][lang]} ·{" "}
                    {formatDate(latest.date, lang)}
                  </p>
                  <h2 id="xs-latest-title">{latest.title}</h2>
                  <p className="xs-text">{latest.summary[lang]}</p>
                  <div className="xs-acts">
                    <a
                      className="btn"
                      href={`${basePath}/examples/geometry/${latest.stem}.smpj`}
                      download
                    >
                      <Download aria-hidden="true" className="size-4" />
                      {copy.download}
                    </a>
                    <WatchLinks ep={latest} lang={lang} />
                  </div>
                  <p className="xs-hint">
                    .smpj · {latest.kb} kB · {copy.howToOpen}
                  </p>
                </div>
              </article>
            </div>
          )}
        </section>

        {/* ------------------------------------------------------- archive */}
        <section id="geometry" className="xs-archive xs-wrap" aria-labelledby="xs-all">
          <h2 id="xs-all">{copy.allEpisodes}</h2>
          <EpisodeArchive lang={lang} />
          <p className="xs-soon">{copy.soon}</p>
        </section>

        {/* -------------------------------------------------- compilations */}
        {compilations.length > 0 && (
          <section className="xs-comp slab" aria-labelledby="xs-comp">
            <div className="xs-wrap">
              <h2 id="xs-comp">{copy.compilations}</h2>
              <p>{copy.compilationsText}</p>
              <ul className="xs-strip">
                {compilations.map((c) => (
                  <li key={c.from}>
                    <a href={c.youtube} target="_blank" rel="noopener">
                      <b>
                        Edivect Geometry Nº {c.from}–{c.to}
                      </b>
                      <small>{formatDate(c.date, lang)} · YouTube</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ------------------------------------------------------- samples */}
        <section id="samples" className="xs-samples xs-wrap" aria-labelledby="xs-samples">
          <h2 id="xs-samples">{copy.samplesTitle}</h2>
          <p className="xs-lede">{copy.samplesText}</p>

          <ol className="xs-stories">
            {stories.map((s) => (
              <li key={s.title.en} className="xs-story">
                <div className="xs-step">
                  <SamplePreview kind={s.input.preview} />
                  <small>{copy.stepInput}</small>
                  <b>{s.input.label[lang]}</b>
                </div>
                <ArrowRight aria-hidden="true" className="xs-arrow" />
                <div className="xs-step">
                  <SamplePreview kind={s.feature.preview} />
                  <small>{copy.stepFeature}</small>
                  <b>{s.feature.label[lang]}</b>
                </div>
                <div className="xs-result slab">
                  <small>{copy.stepResult}</small>
                  <h3>{s.title[lang]}</h3>
                  <p>{s.text[lang]}</p>
                  <div className="xs-acts">
                    {s.links.map((l) => (
                      <a
                        key={l.href}
                        className={l.primary ? "btn" : "xs-btn"}
                        href={href(l.href)}
                        {...(l.open ? { target: "_blank", rel: "noopener" } : { download: true })}
                      >
                        {l.open ? (
                          <ExternalLink aria-hidden="true" className="size-4" />
                        ) : (
                          <Download aria-hidden="true" className="size-4" />
                        )}
                        {l.label[lang]}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <details className="xs-files">
            <summary>
              {copy.allFiles} <span>({files.length})</span>
            </summary>
            <ul>
              {files.map((f) => (
                <li key={f.href}>
                  <span className="xs-ext">{f.format}</span>
                  <span>
                    <b>{f.title[lang]}</b>
                    <small>
                      {f.text[lang]} {f.feature[lang]}
                      {f.size && ` · ${f.size}`}
                    </small>
                  </span>
                  <a
                    className="xs-btn"
                    href={href(f.href)}
                    {...(f.open ? { target: "_blank", rel: "noopener" } : { download: true })}
                  >
                    {copy.open}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="xs-wrap">
          <div className="xs-cta">
            <h2>{copy.ctaTitle}</h2>
            <Button asChild>
              <Link href={`${homePath(lang)}#download`}>
                <Download aria-hidden="true" className="size-4" />
                {copy.getApp}
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer lang={lang} copy={content.copy} columns={content.footerColumns} />
    </div>
  );
}
