import GalleryCard from "./GalleryCard";
import s from "./GalleryGrid.module.css";

export default function GalleryGrid({ artworks, onSelect }) {
  if (artworks.length === 0) {
    return <p className={s.empty}>No artworks in this category yet.</p>;
  }

  return (
    <section className={s.grid} aria-label="Graffiti gallery">
      {artworks.map((artwork, index) => (
        <GalleryCard key={artwork.id} artwork={artwork} index={index} onOpen={() => onSelect(index)} />
      ))}
    </section>
  );
}