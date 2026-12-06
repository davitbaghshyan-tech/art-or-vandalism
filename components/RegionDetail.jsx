import BackButton from "@/components/BackButton";
import styles from "./RegionDetail.module.css";

export default function RegionDetail({ card, backHref, backLabel }) {
  if (!card) return null;

  const images = card.detail.images || [];
  const coverImage = card.detail.coverImage || card.image;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <BackButton fallbackHref={backHref} className={styles.back}>
          <span className={styles.arrow}>←</span>
          {backLabel}
        </BackButton>

        <div className={styles.cover}>
          <img src={coverImage} alt={`${card.title} — cover photograph`} />
        </div>

        <header className={styles.header}>
          <p className={styles.kicker}>ART OR VANDALISM</p>
          <span className={styles.tag}>{card.tag}</span>
          <h1>{card.title}</h1>
          <p className={styles.intro}>{card.detail.intro}</p>
        </header>

        <section className={styles.info}>
          {card.detail.sections.map((section, index) => (
            <article className={styles.section} key={section.heading}>
              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </div>
            </article>
          ))}
        </section>

        {images.length > 0 && (
          <section className={styles.gallerySection}>
            <div className={styles.galleryHeading}>
              <p className={styles.kicker}>VISUAL ARCHIVE</p>
              <h2>Photo gallery</h2>
            </div>
            <div className={styles.gallery}>
              {images.map((item, index) => {
                const image = typeof item === "string" ? { src: item } : item;
                return (
                  <figure className={styles.figure} key={`${image.src}-${index}`}>
                    <img
                      className={styles.galleryImage}
                      src={image.src}
                      alt={image.alt || `${card.title} — photograph ${index + 1}`}
                      loading="lazy"
                    />
                    {(image.caption || image.credit) && (
                      <figcaption className={styles.caption}>
                        {image.caption ? <span>{image.caption}</span> : null}
                        {image.credit ? (
                          <a href={image.source} target="_blank" rel="noreferrer">
                            {image.credit}
                          </a>
                        ) : null}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {card.sources?.length > 0 && (
          <section className={styles.sources}>
            <p className={styles.kicker}>RESEARCH & REFERENCES</p>
            <h2>Sources and further reading</h2>
            <p className={styles.sourcesIntro}>
              Explore these publications and reference pages for more detailed information.
            </p>
            <ul>
              {card.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    <span>{source.title}</span>
                    <span className={styles.external}>↗</span>
                  </a>
                  {source.description ? <p>{source.description}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className={styles.bottom}>
          <BackButton fallbackHref={backHref} className={styles.backBottom}>
            ← BACK TO {backLabel.replace("Back to ", "").toUpperCase()}
          </BackButton>
        </div>
      </div>
    </main>
  );
}
