import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import artworks from "@/lib/artworks";
import { getStore } from "@/lib/store";
import { buildStats } from "@/lib/stats";
import { CHOICES, VOTER_COOKIE, VOTER_COOKIE_MAX_AGE, VOTER_ID_PATTERN } from "@/lib/voting";

export const dynamic = "force-dynamic";

// Body: { artworkId, choice }  where choice is "art" or "vandalism".
// One vote per visitor per picture (the visitor is recognised by a cookie).
export async function POST(request) {
  const store = getStore();
  if (!store) {
    return NextResponse.json({ error: "Voting is not set up yet" }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const { artworkId, choice } = body || {};
  if (!artworks.some((a) => a.id === artworkId) || !CHOICES.includes(choice)) {
    return NextResponse.json({ error: "Unknown picture or choice" }, { status: 400 });
  }

  const jar = await cookies();
  let voterId = jar.get(VOTER_COOKIE)?.value;
  const isNew = !voterId || !VOTER_ID_PATTERN.test(voterId);
  if (isNew) voterId = randomUUID();

  try {
    const result = await store.addVote({ artworkId, choice, voterId });
    const stats = buildStats(await store.getCounts(), artworks);
    const res = NextResponse.json({
      ok: true,
      alreadyVoted: Boolean(result.duplicate),
      choice: result.duplicate ? result.choice : choice,
      ...stats,
    });
    if (isNew) {
      res.cookies.set(VOTER_COOKIE, voterId, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: VOTER_COOKIE_MAX_AGE,
      });
    }
    return res;
  } catch (error) {
    console.error("vote failed", error);
    return NextResponse.json({ error: "Could not save your vote" }, { status: 500 });
  }
}
