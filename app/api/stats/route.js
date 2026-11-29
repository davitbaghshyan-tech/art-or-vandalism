import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import artworks from "@/lib/artworks";
import { getStore } from "@/lib/store";
import { buildStats } from "@/lib/stats";
import { VOTER_COOKIE } from "@/lib/voting";

export const dynamic = "force-dynamic";

// Returns { overall, pieces, mine }: the totals, the totals per picture,
// and what THIS visitor already voted.
export async function GET() {
  const store = getStore();
  if (!store) {
    return NextResponse.json({ error: "The vote database is not set up yet" }, { status: 503 });
  }
  try {
    const jar = await cookies();
    const voterId = jar.get(VOTER_COOKIE)?.value;
    const [counts, mine] = await Promise.all([
      store.getCounts(),
      voterId ? store.getVoterVotes(voterId) : {},
    ]);
    return NextResponse.json(
      { ...buildStats(counts, artworks), mine },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("stats failed", error);
    return NextResponse.json({ error: "Could not load the results" }, { status: 500 });
  }
}
