import s from "./FilterBar.module.css";

export default function FilterBar({ styles, counts, active, onChange }) {
  return (
    <nav className={s.wrap} aria-label="Filter graffiti by style">
      <span className={s.label}>FILTER BY STYLE</span>
      <div className={s.bar}>
        {styles.map((style) => (
          <button
            key={style}
            type="button"
            aria-pressed={active === style}
            onClick={() => onChange(style)}
            className={`${s.filter} ${active === style ? s.active : ""}`}
          >
            {style}
            <span className={s.count}>{counts?.[style] ?? 0}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}