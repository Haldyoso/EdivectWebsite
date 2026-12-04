import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

import { ChannelIcon } from "@/components/examples/channel-icon";
import { WatchLinks } from "@/components/examples/episode-archive";
import { Reveal } from "@/components/motion/reveal";
import {
  categories,
  channels,
  episodes,
  formatDate,
  getExamplesCopy,
} from "@/lib/examples";
import { examplesPath, type Lang } from "@/lib/i18n";
import { basePath } from "@/lib/site";

/** How many of the newest episodes the home page shows. */
const SHOWN = 3;

/**
 * Edivect Geometry on the home page: the newest episodes as paper sheets on a
 * dark band, the channels, and the way into /examples. It reads the same list
 * as /examples (lib/examples.ts), so a published episode appears on both.
 */
export function GeometryStrip({ lang }: { lang: Lang }) {
  const copy = getExamplesCopy(lang);
  const latest = [...episodes].sort((a, b) => b.n - a.n).slice(0, SHOWN);
  const live = channels.filter((c) => c.url);
  const next = (latest[0]?.n ?? 0) + 1;
  const more = examplesPath(lang);

  if (latest.length === 0) return null;

  return (
    <section id="geometry" aria-labelledby="geometry-title" className="geo slab">
      <div className="wrap">
        <div className="geo-head">
          <Reveal>
            <p className="geo-over">Edivect Geometry · Engineering in Motion</p>
            <h2 id="geometry-title" className="h-section">
              {copy.home.title}
            </h2>
            <p className="geo-text">{copy.home.text}</p>
          </Reveal>
          {live.length > 0 && (
            <div className="geo-follow">
              <span>{copy.followAction}</span>
              {live.map((c) => (
                <a
                  key={c.id}
                  href={c.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${c.name} ${c.handle}`}
                >
                  <ChannelIcon id={c.id} className="size-[18px]" />
                </a>
              ))}
            </div>
          )}
        </div>

        <ul className="geo-reel">
          {latest.map((ep, i) => (
            <li
              key={ep.n}
              className="xs-card sheet paper"
              style={{ ["--tilt" as string]: `${[-0.6, 0.5, 0][i % 3]}deg` }}
            >
              {/* Plain <img> with basePath: images are unoptimized, see components/ui/screenshot.tsx. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${basePath}/examples/geometry/${ep.stem}.jpg`}
                alt=""
                width={540}
                height={960}
                loading="lazy"
              />
              <div className="xs-card-body">
                <p className="xs-meta">
                  <span>
                    Nº {ep.n} · {categories[ep.category][lang]}
                  </span>
                  <span>{formatDate(ep.date, lang)}</span>
                </p>
                <h3>{ep.title}</h3>
                <div className="xs-acts">
                  <a
                    className="xs-btn"
                    href={`${basePath}/examples/geometry/${ep.stem}.smpj`}
                    download
                    title={copy.howToOpen}
                  >
                    <Download aria-hidden="true" className="size-4" />
                    .smpj · {ep.kb} kB
                  </a>
                  <WatchLinks ep={ep} lang={lang} />
                </div>
              </div>
            </li>
          ))}
          {/* While fewer than three episodes exist, the notes fill the empty columns. */}
          <li className="geo-note" style={{ gridColumn: `span ${SHOWN + 1 - latest.length}` }}>
            <p>
              <b>{copy.home.next(next)}</b>
              {copy.home.nextText}
            </p>
            <p>
              <b>{copy.samplesTitle}</b>
              {copy.home.samplesText}{" "}
              <Link href={`${more}#samples`}>{copy.open}</Link>
            </p>
          </li>
        </ul>

        <p className="geo-foot">
          <Link href={more} className="link-arrow">
            {copy.home.all}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
