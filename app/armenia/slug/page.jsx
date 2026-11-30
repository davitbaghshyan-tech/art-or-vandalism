import RegionDetail from "@/components/RegionDetail";
import { armeniaCards } from "@/lib/regionData";

export default async function ArmeniaDetailPage({ params }) {
  const { slug } = await params;

  const card = armeniaCards.find(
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
      backHref="/armenia"
      backLabel="Back to Armenia"
    />
  );
}