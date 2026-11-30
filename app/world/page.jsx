import Link from "next/link";
import styles from "./World.module.css";
import { worldCards } from "@/lib/regionData";

export default function Page() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>
          ART OR VANDALISM · WORLD
        </p>

        <h1>The same debate, worldwide</h1>

        <p className={styles.lead}>
          Street art takes different forms around the world.
          Explore how permission, community, heritage, law
          and creativity shape the debate in different places.
        </p>
      </header>

      <section className={styles.grid}>
        {worldCards.map((card) => (
          <Link
            href={`/world/${card.slug}`}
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