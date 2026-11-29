import s from "./VoteButtons.module.css";

// The two big choices.
export default function VoteButtons({ onVote, disabled }) {
  return (
    <div className={s.wrap}>
      <p className={s.question}>What is it?</p>
      <button type="button" className={`${s.btn} ${s.art}`} disabled={disabled} onClick={() => onVote("art")}>
        <span className={s.big}>ART</span>
        <span className={s.small}>It belongs on a wall.</span>
      </button>
      <button
        type="button"
        className={`${s.btn} ${s.van}`}
        disabled={disabled}
        onClick={() => onVote("vandalism")}
      >
        <span className={s.big}>VANDALISM</span>
        <span className={s.small}>It should not be there.</span>
      </button>
    </div>
  );
}
