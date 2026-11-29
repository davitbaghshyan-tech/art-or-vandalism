"use client";

import { useState } from "react";
import useVote from "@/hooks/useVote";
import VoteCard from "./VoteCard";
import VoteButtons from "./VoteButtons";
import VoteResult from "./VoteResult";
import VoteDone from "./VoteDone";
import s from "./VoteView.module.css";

// The vote page: one picture at a time. Vote, see what others think, go to the next one.
export default function VoteView({ artworks }) {
  const { data, error, busy, vote, reload } = useVote();
  const [index, setIndex] = useState(null); // null = start at the first picture not voted on yet

  if (!data) {
    return (
      <main className={s.page}>
        <div className={s.wrap}>
          {error ? (
            <p className={s.status} role="alert">
              {error}{" "}
              <button type="button" className={s.retry} onClick={reload}>
                TRY AGAIN
              </button>
            </p>
          ) : (
            <p className={s.status}>Loading...</p>
          )}
        </div>
      </main>
    );
  }

  const total = artworks.length;
  const votedCount = artworks.filter((a) => data.mine[a.id]).length;
  const firstUnvoted = artworks.findIndex((a) => !data.mine[a.id]);
  const position = index ?? (firstUnvoted === -1 ? total : firstUnvoted);

  if (position >= total) {
    const remaining = total - votedCount;
    const review = () => setIndex(firstUnvoted === -1 ? 0 : firstUnvoted);
    return (
      <main className={s.page}>
        <div className={s.wrap}>
          <VoteDone total={total} remaining={remaining} onReview={review} />
        </div>
      </main>
    );
  }

  const current = artworks[position];
  const myChoice = data.mine[current.id];

  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <header className={s.head}>
          <span className={s.kicker}>YOUR TURN</span>
          <h1 className={s.title}>
            Art <em>or</em> Vandalism?
          </h1>
        </header>

        <div className={s.progress} aria-hidden="true">
          <div className={s.fill} style={{ width: `${(votedCount / total) * 100}%` }} />
        </div>
        <p className={s.meta}>
          <span>
            PIECE {position + 1} OF {total}
          </span>
          <span>
            VOTED {votedCount} / {total}
          </span>
        </p>

        {error && (
          <p className={s.error} role="alert">
            {error}
          </p>
        )}

        <div className={s.stage}>
          <VoteCard key={current.id} artwork={current} />

          <section className={s.panel} aria-live="polite">
            {myChoice ? (
              <VoteResult
                choice={myChoice}
                piece={data.pieces[current.id]}
                isLast={position === total - 1}
                onNext={() => setIndex(position + 1)}
              />
            ) : (
              <>
                <VoteButtons
                  disabled={busy}
                  onVote={(choice) => {
                    setIndex(position); // stay on this picture to show its result
                    vote(current.id, choice);
                  }}
                />
                <div className={s.nav}>
                  <button
                    type="button"
                    className={s.link}
                    disabled={position === 0}
                    onClick={() => setIndex(position - 1)}
                  >
                    BACK
                  </button>
                  <button type="button" className={s.link} onClick={() => setIndex(position + 1)}>
                    SKIP
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
