
"use client";

import { useEffect, useRef, useState } from "react";
import s from "./SprayIntro.module.css";

export default function SprayIntro({ onReveal }) {
  const ref = useRef(null);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      setGone(true);
      return;
    }

    const duration = 2800;
    const startTime = performance.now();

    let cancelled = false;
    let raf = 0;
    let last = null;
    let fadingTimer;
    let revealTimer;

    // Start sound and animation together
    const audio = new Audio("/sounds/spray.mp3");
    audio.volume = 0.8;
    audio.play().catch(() => {});

    function stopSound() {
      audio.pause();
      audio.currentTime = 0;
    }

    const x = cv.getContext("2d");
    const W = (cv.width = window.innerWidth);
    const H = (cv.height = window.innerHeight);

    // Dark concrete wall
    x.fillStyle = "#161617";
    x.fillRect(0, 0, W, H);

    for (let i = 0; i < 4000; i++) {
      x.fillStyle =
        "rgba(255,255,255," + Math.random() * 0.07 + ")";

      x.fillRect(
        Math.random() * W,
        Math.random() * H,
        1 + Math.random() * 2,
        1 + Math.random() * 2
      );
    }

    const rows = 7;
    const rh = H / rows;
    const R = rh * 0.95;

    function blob(px, py) {
      const g = x.createRadialGradient(px, py, 0, px, py, R);

      g.addColorStop(0, "rgba(0,0,0,.45)");
      g.addColorStop(0.6, "rgba(0,0,0,.2)");
      g.addColorStop(1, "rgba(0,0,0,0)");

      x.fillStyle = g;
      x.beginPath();
      x.arc(px, py, R, 0, 7);
      x.fill();

      for (let k = 0; k < 14; k++) {
        const a = Math.random() * 6.28;
        const d = Math.random() * R * 1.3;

        x.beginPath();
        x.arc(
          px + Math.cos(a) * d,
          py + Math.sin(a) * d,
          Math.random() * 2.2,
          0,
          7
        );
        x.fill();
      }
    }

    function pos(p) {
      const r = Math.min(rows - 1, Math.floor(p * rows));
      const t = p * rows - r;

      return {
        x: (r % 2 ? 1 - t : t) * (W + R * 1.2) - R * 0.6,
        y: (r + 0.5) * rh + Math.sin(p * 60) * rh * 0.18,
      };
    }

    function frame() {
      if (cancelled) return;

      const progress = Math.min(
        1,
        (performance.now() - startTime) / duration
      );

      x.globalCompositeOperation = "destination-out";

      const current = pos(progress);

      if (last && Math.abs(last.y - current.y) < rh) {
        for (let k = 1; k <= 4; k++) {
          blob(
            last.x + ((current.x - last.x) * k) / 4,
            last.y + ((current.y - last.y) * k) / 4
          );
        }
      } else {
        blob(current.x, current.y);
      }

      last = current;

      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        stopSound();
        setFading(true);
        fadingTimer = setTimeout(() => setGone(true), 800);
      }
    }

    raf = requestAnimationFrame(frame);

    revealTimer = setTimeout(onReveal, 2200);

    return () => {
      cancelled = true;

      cancelAnimationFrame(raf);
      clearTimeout(fadingTimer);
      clearTimeout(revealTimer);

      stopSound();
      audio.src = "";
    };
  }, []);

  if (gone) return null;

  return (
    <canvas
      ref={ref}
      className={`${s.canvas} ${fading ? s.done : ""}`}
      aria-hidden="true"
    />
  );
}
