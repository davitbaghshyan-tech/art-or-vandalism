import Link from "next/link";
import s from "./VoteDone.module.css";

// Shown after the last picture.
export default function VoteDone({ total, remaining, onReview }) {
  const all = remaining === 0;
  return (
    <section className={s.done}>
      <span className={s.kicker}>THANK YOU</span>
      <h1 className={s.title}>{all ? "You judged them all" : "That was the last one"}</h1>
      <p className={s.text}>
        {all
          ? `You voted on all ${total} pieces. Now see what everyone else thinks.`
          : `You skipped ${remaining} ${remaining === 1 ? "piece" : "pieces"}. You can still vote on ${
              remaining === 1 ? "it" : "them"
            }.`}
      </p>
      <div className={s.actions}>
        <Link href="/results" className={s.primary}>
          SEE THE RESULTS
        </Link>
        <button type="button" className={s.secondary} onClick={onReview}>
          {all ? "BACK TO THE START" : "VOTE ON SKIPPED"}
        </button>
      </div>
    </section>
  );
}
