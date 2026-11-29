"use client";

import { useEffect, useRef } from "react";
import GalleryImage from "./GalleryImage";
import s from "./Lightbox.module.css";

// Full-screen view. Arrows, keyboard (← → Esc) and swipe on phones.
export default function Lightbox({ artworks, index, onClose, onChange }) {
  const artwork = artworks[index];
  const total = artworks.length;
  const touchX = useRef(null);

  const go = (step) => onChange((index + step + total) % total);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (total > 1 && e.key === "ArrowLeft") go(-1);
      if (total > 1 && e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total]);

  // stop the page behind from scrolling
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  function onTouchEnd(e) {
    if (touchX.current === null || total < 2) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  }

  return (
    <div className={s.backdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label={artwork.title}>
      <div
        className={s.modal}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div className={s.imageArea}>
          <GalleryImage key={artwork.id} src={artwork.image} alt={artwork.title} sizes="100vw" fit="contain" />

          <button type="button" className={s.close} onClick={onClose} aria-label="Close">
            ×
          </button>

          {total > 1 && (
            <>
              <button type="button" className={`${s.arrow} ${s.left}`} onClick={() => go(-1)} aria-label="Previous">
                ←
              </button>
              <button type="button" className={`${s.arrow} ${s.right}`} onClick={() => go(1)} aria-label="Next">
                →
              </button>
            </>
          )}
        </div>

        <div className={s.details}>
          <div>
            <span className={s.category}>
              {artwork.style}
              {artwork.location ? ` / ${artwork.location}` : ""}
            </span>
            <h2>{artwork.title}</h2>
            <p>{artwork.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}