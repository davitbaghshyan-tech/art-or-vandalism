"use client";

import Link from "next/link";
import useCountUp from "@/hooks/useCountUp";
import ResultsBar from "./ResultsBar";
import s from "./ResultsHero.module.css";

const NONE = { artVotes: 0, vandalismVotes: 0, total: 0, artPct: 0, vandalismPct: 0 };

// Title + the big live numbers for all votes together.
export default function ResultsHero({ overall }) {
  const o = overall || NONE;
  const artPct = useCountUp(o.artPct);
  const vanPct = useCountUp(o.vandalismPct);
  const artVotes = useCountUp(o.artVotes);
  const vanVotes = useCountUp(o.vandalismVotes);
  const total = useCountUp(o.total);

  return (
    <header className={s.hero}>
      <span className={s.kicker}>
        <i className={s.dot} />
        LIVE RESULTS
      </span>
      <h1 className={s.title}>What people think</h1>

      <div className={s.numbers}>
        <div className={`${s.block} ${s.art}`}>
          <span className={s.pct}>{artPct}%</span>
          <span className={s.label}>SAY ART</span>
          <span className={s.votes}>
            {artVotes} {artVotes === 1 ? "vote" : "votes"}
          </span>
        </div>
        <div className={`${s.block} ${s.van}`}>
          <span className={s.pct}>{vanPct}%</span>
          <span className={s.label}>SAY VANDALISM</span>
          <span className={s.votes}>
            {vanVotes} {vanVotes === 1 ? "vote" : "votes"}
          </span>
        </div>
      </div>

      <ResultsBar {...o} size="large" />

      <p className={s.total}>
        {o.total === 0 ? "No votes yet. Be the first!" : `${total} ${total === 1 ? "vote" : "votes"} in total`}
      </p>
      <Link href="/vote" className={s.cta}>
        CAST YOUR VOTE
      </Link>
    </header>
  );
}
