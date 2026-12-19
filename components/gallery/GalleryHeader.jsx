
import s from "./GalleryHeader.module.css";

// Gallery heading
const KICKER = "BEHIND THE WALLS";
const LINES = ["Walls", "are", "speaking"];
const INTRO =
  "Every wall has a story. From the streets of Armenia to cities around the world, graffiti says what people cannot say out loud. Look closely, then decide.";
const STICKER = "ART OR VANDALISM? YOU DECIDE";

const LINE_STYLES = [s.white, s.outline, s.pink];


export default function GalleryHeader({ total }) {
  return (
    <header className={s.header}>
      <div className={s.top}>
        <span className={s.kicker}>{KICKER}</span>
        <span className={s.counter}>
          {String(total).padStart(2, "0")} PIECES
        </span>
      </div>

      <div className={s.heroGrid}>
        <div className={s.content}>
          <div className={s.titleWrap}>
            <h1 className={s.title}>
              {LINES.map((word, i) => (
                <span
                  key={word}
                  className={`${s.line} ${LINE_STYLES[i % 3]}`}
                  style={{ "--d": `${i * 0.15}s` }}
                >
                  {word}

                
                </span>
              ))}
            </h1>
          </div>

          <div className={s.bottom}>
            <p>{INTRO}</p>
            <span className={s.sticker}>{STICKER}</span>
          </div>
        </div>

        <a
          href="https://streetartcities.com/cities/paris"
          target="_blank"
          rel="noopener noreferrer"
          className={s.feature}
          aria-label="Explore street art around the world on Street Art Cities"
        >
   <img
  src="/images/street-art-world.webp"
  alt="Street art around the world"
  className={s.featureImage}
/>

          <div className={s.featureOverlay}>
            <span className={s.featureTag}>
              <span className={s.liveDot} />
              STREET ART WORLDWIDE
            </span>

            <div className={s.featureBottom}>
              <div>
                <span className={s.featureEyebrow}>
                  THE WORLD IS YOUR CANVAS
                </span>
                <h2>ART HAS NO BORDERS.</h2>
              </div>

              <span className={s.featureArrow}>↗</span>
            </div>

            <span className={s.featureButton}>
              EXPLORE STREET ART
              <span>↗</span>
            </span>
          </div>
        </a>
      </div>
    </header>
  );
}
