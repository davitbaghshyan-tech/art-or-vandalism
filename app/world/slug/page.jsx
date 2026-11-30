import RegionDetail from "@/components/RegionDetail";
import { worldCards } from "@/lib/regionData";

export default async function WorldDetailPage({ params }) {
  const { slug } = await params;

  const card = worldCards.find(
    (item) => item.slug === slug
  );

  if (!card) {
    return (
      <main style={{ padding: "140px 5vw", color: "white" }}>
        <h1>Page not found</h1>
      </main>
    );
  }

  return (
    <RegionDetail
      card={card}
      backHref="/world"
      backLabel="Back to World"
    />
  );
}