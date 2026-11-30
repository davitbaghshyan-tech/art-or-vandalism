import artworks from "@/lib/artworks";
import VoteView from "@/components/vote/VoteView";

export const metadata = { title: "Vote | Art or Vandalism?" };

export default function VotePage() {
  return <VoteView artworks={artworks} />;
}
