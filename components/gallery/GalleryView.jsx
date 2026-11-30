"use client";

import { useState } from "react";
import GalleryHeader from "./GalleryHeader";
import FilterBar from "./FilterBar";
import GalleryGrid from "./GalleryGrid";
import Lightbox from "./Lightbox";
import s from "./GalleryView.module.css";

const PAGE_SIZE = 12;

export default function GalleryView({ artworks }) {
  const [filter, setFilter] = useState("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [active, setActive] = useState(null); // index in the filtered list, or null

  const styles = ["All", ...new Set(artworks.map((a) => a.style))];
  const counts = { All: artworks.length };
  artworks.forEach((a) => {
    counts[a.style] = (counts[a.style] || 0) + 1;
  });

  const filtered = filter === "All" ? artworks : artworks.filter((a) => a.style === filter);
  const shown = filtered.slice(0, limit);

  function changeFilter(next) {
    setFilter(next);
    setLimit(PAGE_SIZE);
    setActive(null);
  }

  return (
    <main className={s.page}>
      <GalleryHeader total={artworks.length} />
      <FilterBar styles={styles} counts={counts} active={filter} onChange={changeFilter} />
      <GalleryGrid key={filter} artworks={shown} onSelect={setActive} />

      {filtered.length > limit && (
        <button type="button" className={s.more} onClick={() => setLimit(limit + PAGE_SIZE)}>
          SHOW MORE ({filtered.length - limit} LEFT)
        </button>
      )}

      <footer className={s.footer}>
        <span>ART IS EVERYWHERE.</span>
        <span>KEEP LOOKING.</span>
      </footer>

      {active !== null && (
        <Lightbox
          artworks={filtered}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      )}
    </main>
  );
}