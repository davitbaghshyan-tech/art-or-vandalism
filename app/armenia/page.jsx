import Link from "next/link";
import styles from "./Armenia.module.css";
import { armeniaCards } from "@/lib/regionData";

export default function Page() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>
          ART OR VANDALISM · ARMENIA
        </p>

        <h1>Armenia: Yerevan and beyond</h1>

        <p className={styles.lead}>
          Explore street art in Armenia. From community murals
          and organized projects to graffiti that sparks debate,
          each place tells a different story.
        </p>
      </header>

      <section className={styles.grid}>
        {armeniaCards.map((card) => (
          <Link
            href={`/armenia/${card.slug}`}
            className={styles.card}
            key={card.slug}
          >
            <div className={styles.image}>
              <img src={card.image} alt={card.title} />
            </div>

            <div className={styles.content}>
              <span className={styles.tag}>
                {card.tag}
              </span>

              <h2>{card.title}</h2>

              <p>{card.description}</p>

              <span className={styles.explore}>
                EXPLORE STORY ↗
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}