import GalleryImage from "@/components/gallery/GalleryImage";
import ResultsBar from "./ResultsBar";
import s from "./PieceList.module.css";

// Every picture with its own split, most voted first.
export default function PieceList({ artworks, pieces }) {
  const rows = artworks
    .map((a, i) => ({ a, i, p: pieces[a.id] }))
    .filter((r) => r.p)
    .sort((x, y) => y.p.total - x.p.total || x.i - y.i);

  return (
    <section className={s.section} aria-label="Results for every picture">
      <h2 className={s.heading}>Every piece</h2>
      <ol className={s.list}>
        {rows.map(({ a, p }, n) => (
          <li key={a.id} className={s.row}>
            <span className={s.rank}>{String(n + 1).padStart(2, "0")}</span>
            <div className={s.thumb}>
              <GalleryImage src={a.image} alt="" sizes="96px" />
            </div>
            <div className={s.body}>
              <div className={s.top}>
                <h3 className={s.name}>{a.title}</h3>
                <span className={s.votes}>
                  {p.total} {p.total === 1 ? "vote" : "votes"}
                </span>
              </div>
              <ResultsBar {...p} size="small" />
              <div className={s.split}>
                <span className={s.artText}>{p.artPct}% art</span>
                <span className={s.vanText}>{p.vandalismPct}% vandalism</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
