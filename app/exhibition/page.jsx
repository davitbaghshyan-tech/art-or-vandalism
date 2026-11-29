import styles from "./Exhibition.module.css";

export const metadata = {
  title: "Exhibition | Art or Vandalism?",
  description: "Explore the Art or Vandalism presentation, slide by slide.",
};

const slides = Array.from({ length: 15 }, (_, index) => index + 1);

export default function ExhibitionPage() {
  return (
    <main className={styles.exhibition} aria-label="Graffiti: Art or Vandalism presentation">
      {slides.map((slide) => {
        const number = String(slide).padStart(2, "0");
        return (
          <section className={styles.slide} key={slide} aria-label={`Slide ${slide} of ${slides.length}`}>
            <img
              className={styles.slideImage}
              src={`/images/exhibition/slide-${number}.webp`}
              alt={`Art or Vandalism presentation — slide ${slide}`}
              loading={slide === 1 ? "eager" : "lazy"}
              fetchPriority={slide === 1 ? "high" : "auto"}
              draggable="false"
            />
            <span className={styles.counter}>{number} / {String(slides.length).padStart(2, "0")}</span>
          </section>
        );
      })}
    </main>
  );
}
