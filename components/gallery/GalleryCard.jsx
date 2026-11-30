"use client";

import { useEffect, useRef, useState } from "react";
import GalleryImage from "./GalleryImage";
import s from "./GalleryCard.module.css";

export default function GalleryCard({ artwork, index, onOpen }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  // fade the card in when it scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`${s.card} ${index % 5 === 1 ? s.tall : ""} ${shown ? s.shown : s.hidden}`}
      style={{ "--d": `${(index % 3) * 90}ms` }}
      onClick={onOpen}
      tabIndex={0}
      role="button"
      aria-label={`View ${artwork.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <div className={s.imageWrap}>
        <GalleryImage
          src={artwork.image}
          alt={artwork.title}
          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
        />
        <div className={s.overlay}>
          <span className={s.view}>VIEW PIECE ↗</span>
        </div>
      </div>

      <div className={s.info}>
        <div>
          <h2>{artwork.title}</h2>
          <p>{artwork.description}</p>
          {artwork.location && <span className={s.place}>{artwork.location}</span>}
        </div>
        <span className={s.style}>{artwork.style}</span>
      </div>
    </article>
  );
}