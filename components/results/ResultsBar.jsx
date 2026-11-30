import s from "./ResultsBar.module.css";

// Art (pink) against Vandalism (cyan). size: "large" shows the words, "small" is a thin line.
export default function ResultsBar({ artPct = 0, vandalismPct = 0, total = 0, size = "large" }) {
  const empty = total === 0;
  const large = size === "large";
  return (
    <div
      className={`${s.bar} ${large ? s.large : s.small} ${empty ? s.empty : ""}`}
      role="img"
      aria-label={empty ? "No votes yet" : `${artPct}% art, ${vandalismPct}% vandalism`}
    >
      <div className={s.art} style={{ width: `${empty ? 50 : artPct}%` }}>
        {large && !empty && artPct >= 14 && <span>ART {artPct}%</span>}
      </div>
      <div className={s.van}>
        {large && !empty && vandalismPct >= 14 && <span>VANDALISM {vandalismPct}%</span>}
      </div>
      {large && empty && <span className={s.none}>NO VOTES YET</span>}
    </div>
  );
}
