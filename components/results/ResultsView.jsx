"use client";

import useStats from "@/hooks/useStats";
import ResultsHero from "./ResultsHero";
import TopPieces from "./TopPieces";
import PieceList from "./PieceList";
import s from "./ResultsView.module.css";

// The results page. Refreshes by itself, so the numbers change while you watch.
export default function ResultsView({ artworks }) {
  const { data, error } = useStats(5000);

  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <ResultsHero overall={data?.overall} />

        {!data && error && (
          <p className={s.error} role="alert">
            {error}
          </p>
        )}
        {!data && !error && <p className={s.status}>Loading results...</p>}

        {data && (
          <>
            <TopPieces artworks={artworks} pieces={data.pieces} />
            <PieceList artworks={artworks} pieces={data.pieces} />
            <p className={s.live}>
              <i className={s.dot} />
              {error ? "Connection lost. Trying again..." : "Updates every 5 seconds"}
            </p>
          </>
        )}
      </div>
    </main>
  );
}
