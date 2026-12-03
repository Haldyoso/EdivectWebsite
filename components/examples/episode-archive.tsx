"use client";

import { Download } from "lucide-react";
import { useMemo, useState } from "react";

import { ChannelIcon } from "@/components/examples/channel-icon";
import {
  categories,
  episodes,
  formatDate,
  getExamplesCopy,
  type CategoryId,
  type Episode,
} from "@/lib/examples";
import type { Lang } from "@/lib/i18n";
import { basePath } from "@/lib/site";

export const pad = (n: number) => String(n).padStart(2, "0");

export function WatchLinks({ ep, lang }: { ep: Episode; lang: Lang }) {
  const copy = getExamplesCopy(lang);
  const links = (
    [
      ["youtube", "YouTube", ep.youtube],
      ["instagram", "Instagram", ep.instagram],
      ["tiktok", "TikTok", ep.tiktok],
    ] as const
  ).filter(([, , href]) => Boolean(href));
  if (links.length === 0) return null;
  return (
    <span className="xs-watch">
      {links.map(([id, name, href]) => (
        <a key={id} href={href} target="_blank" rel="noopener" aria-label={`${copy.watchOn} ${name}`}>
          <ChannelIcon id={id} className="size-[18px]" />
        </a>
      ))}
    </span>
  );
}

export function EpisodeArchive({ lang }: { lang: Lang }) {
  const copy = getExamplesCopy(lang);
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [newest, setNewest] = useState(true);

  // Only topics that already have an episode get a chip.
  const used = useMemo(
    () => (Object.keys(categories) as CategoryId[]).filter((c) => episodes.some((e) => e.category === c)),
    [],
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes
      .filter((e) => cat === "all" || e.category === cat)
      .filter((e) =>
        !q ||
        `${e.title} ${e.summary[lang]} ${categories[e.category][lang]} ${e.n}`.toLowerCase().includes(q),
      )
      .sort((a, b) => (newest ? b.n - a.n : a.n - b.n));
  }, [cat, query, newest, lang]);

  return (
    <>
      <div className="xs-bar">
        <div className="xs-row">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.search}
          />
          <select
            value={newest ? "new" : "old"}
            onChange={(e) => setNewest(e.target.value === "new")}
            aria-label={copy.sort}
          >
            <option value="new">{copy.newest}</option>
            <option value="old">{copy.oldest}</option>
          </select>
          <span className="xs-count" aria-live="polite">
            {copy.count(list.length, episodes.length)}
          </span>
        </div>
        {used.length > 1 && (
          <div className="xs-chips" role="group" aria-label={copy.allEpisodes}>
            {(["all", ...used] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c === "all" ? copy.all : categories[c][lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      {list.length === 0 ? (
        <p className="xs-empty">{copy.empty}</p>
      ) : (
        <ul className="xs-grid">
          {list.map((ep, i) => (
            <li
              key={ep.n}
              id={`geometry-${pad(ep.n)}`}
              className="xs-card sheet paper"
              style={{ ["--tilt" as string]: `${[0.6, -0.5, 0][i % 3]}deg` }}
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
                <p className="xs-summary">{ep.summary[lang]}</p>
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
        </ul>
      )}
    </>
  );
}
