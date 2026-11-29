import { getSupabase } from "@/lib/supabase";

// Online version: votes live in the Supabase table "votes" (see supabase/schema.sql)
const supabaseStore = {
  async addVote({ artworkId, choice, voterId }) {
    const db = getSupabase();
    const { error } = await db
      .from("votes")
      .insert({ artwork_id: artworkId, choice, voter_id: voterId });
    if (!error) return { ok: true };

    if (error.code === "23505") {
      // this visitor already voted on this picture
      const { data } = await db
        .from("votes")
        .select("choice")
        .eq("artwork_id", artworkId)
        .eq("voter_id", voterId)
        .maybeSingle();
      return { duplicate: true, choice: data?.choice };
    }
    throw new Error(error.message);
  },

  async getCounts() {
    const { data, error } = await getSupabase()
      .from("vote_counts")
      .select("artwork_id, art_count, vandalism_count");
    if (error) throw new Error(error.message);
    const counts = {};
    for (const row of data) {
      counts[row.artwork_id] = { art: row.art_count, vandalism: row.vandalism_count };
    }
    return counts;
  },

  async getVoterVotes(voterId) {
    const { data, error } = await getSupabase()
      .from("votes")
      .select("artwork_id, choice")
      .eq("voter_id", voterId);
    if (error) throw new Error(error.message);
    const mine = {};
    for (const row of data) mine[row.artwork_id] = row.choice;
    return mine;
  },
};

export default supabaseStore;
