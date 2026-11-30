"use client";

import { useState } from "react";
import Image from "next/image";
import SprayIntro from "./SprayIntro";
import GlitchTitle from "./GlitchTitle";
import TapeStrip from "./TapeStrip";
import s from "./HomeHero.module.css";

// Puts the home screen together. One screen, no scrolling.
export default function HomeHero() {
  const [ready, setReady] = useState(false); // true after the spray opening

  return (
    <section className={s.hero}>
      <Image src="/images/wall.jpg" alt="" fill priority sizes="100vw" className={s.wall} />
      <div className={s.scrim} />
      <SprayIntro onReveal={() => setReady(true)} />
      <div className={s.content}>
        <GlitchTitle ready={ready} />
        <p className={`${s.sub} ${ready ? s.ready : ""}`}>
          Look at the work. Cast your vote. See what everyone thinks.
        </p>
      </div>
      <TapeStrip ready={ready} />
    </section>
  );
}
