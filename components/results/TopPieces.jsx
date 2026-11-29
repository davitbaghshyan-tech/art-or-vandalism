import GalleryImage from "@/components/gallery/GalleryImage";
import s from "./TopPieces.module.css";

function best(artworks, pieces, key, skipId) {
  let top = null;
  for (const a of artworks) {
    const p = pieces[a.id];
    if (!p || p.total === 0 || a.id === skipId) continue;
    if (!top || p[key] > top.p[key] || (p[key] === top.p[key] && p.total > top.p.total)) {
      top = { a, p };
    }
  }
  return top;
}

// The picture most people call art, and the one most people call vandalism.
export default function TopPieces({ artworks, pieces }) {
  const art = best(artworks, pieces, "artPct");
  const van = best(artworks, pieces, "vandalismPct", art?.a.id);
  if (!art && !van) return null;

  return (
    <section className={s.section} aria-label="Most art and most vandalism">
      <h2 className={s.heading}>The extremes</h2>
      <div className={s.grid}>
        {art && <Card title="MOST ART" pct={art.p.artPct} item={art} tone="art" />}
        {van && <Card title="MOST VANDALISM" pct={van.p.vandalismPct} item={van} tone="van" />}
      </div>
    </section>
  );
}

function Card({ title, pct, item, tone }) {
  return (
    <article className={`${s.card} ${tone === "art" ? s.art : s.van}`}>
      <div className={s.image}>
        <GalleryImage src={item.a.image} alt={item.a.title} sizes="(max-width: 700px) 100vw, 45vw" />
        <span className={s.tag}>{title}</span>
      </div>
      <div className={s.info}>
        <h3 className={s.name}>{item.a.title}</h3>
        <p className={s.stat}>
          <b>{pct}%</b> of {item.p.total} {item.p.total === 1 ? "vote" : "votes"}
        </p>
      </div>
    </article>
  );
}
