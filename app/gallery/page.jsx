import artworks from "@/lib/artworks";
import GalleryView from "@/components/gallery/GalleryView";

export const metadata = { title: "Gallery | Art or Vandalism?" };

export default function GalleryPage() {
  return <GalleryView artworks={artworks} />;
}