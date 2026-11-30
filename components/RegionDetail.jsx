import Link from "next/link";
import styles from "./RegionDetail.module.css";

export default function RegionDetail({
  card,
  backHref,
  backLabel,
}) {
  if (!card) {
    return null;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link
          href={backHref}
          className={styles.back}
        >
          <span className={styles.arrow}>←</span>
          {backLabel}
        </Link>

        <header className={styles.header}>
          <p className={styles.kicker}>
            ART OR VANDALISM
          </p>

          <span className={styles.tag}>
            {card.tag}
          </span>

          <h1>{card.title}</h1>

          <p className={styles.intro}>
            {card.detail.intro}
          </p>
        </header>

        <section className={styles.gallery}>
          {card.detail.images.map((image, index) => (
            <div
              className={styles.image}
              key={image}
            >
              <img
                src={image}
                alt={`${card.title} - image ${index + 1}`}
              />
            </div>
          ))}
        </section>

        <section className={styles.info}>
          {card.detail.sections.map((section, index) => (
            <article
              className={styles.section}
              key={index}
            >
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

        <div className={styles.bottom}>
          <Link
            href={backHref}
            className={styles.backBottom}
          >
            ← BACK TO {backLabel.toUpperCase()}
          </Link>
        </div>
      </div>
    </main>
  );
}