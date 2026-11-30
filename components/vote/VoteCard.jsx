import GalleryImage from "@/components/gallery/GalleryImage";
import s from "./VoteCard.module.css";

// The picture being judged, with its title and short description.
export default function VoteCard({ artwork }) {
  return (
    <article className={s.card}>
      <div className={s.frame}>
        <GalleryImage
          src={artwork.image}
          alt={artwork.title}
          sizes="(max-width: 900px) 100vw, 60vw"
          fit="contain"
        />
      </div>
      <div className={s.info}>
        <span className={s.meta}>
          <b>{artwork.style}</b>
          {artwork.location ? ` / ${artwork.location}` : ""}
        </span>
        <h2 className={s.name}>{artwork.title}</h2>
        <p className={s.text}>{artwork.description}</p>
      </div>
    </article>
  );
}
