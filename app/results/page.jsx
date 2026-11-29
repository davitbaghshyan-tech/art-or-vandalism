import artworks from "@/lib/artworks";
import ResultsView from "@/components/results/ResultsView";

export const metadata = { title: "Results | Art or Vandalism?" };

export default function ResultsPage() {
  return <ResultsView artworks={artworks} />;
}
