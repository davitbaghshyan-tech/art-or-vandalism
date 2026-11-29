import ResultsBar from "@/components/results/ResultsBar";
import s from "./VoteResult.module.css";

// Shown right after voting: what you chose, and what everyone else thinks about this picture.
export default function VoteResult({ choice, piece, isLast, onNext }) {
  const isArt = choice === "art";
  return (
    <div className={s.wrap}>
      <span className={`${s.badge} ${isArt ? s.art : s.van}`}>
        YOU VOTED {isArt ? "ART" : "VANDALISM"}
      </span>
      <p className={s.lead}>Here is what everyone thinks about this one:</p>
      <ResultsBar {...piece} size="large" />
      <p className={s.note}>
        {piece.total} {piece.total === 1 ? "vote" : "votes"} so far
      </p>
      <button type="button" className={s.next} onClick={onNext}>
        {isLast ? "FINISH" : "NEXT PIECE"}
      </button>
    </div>
  );
}
