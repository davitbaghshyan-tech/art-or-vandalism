import fileStore from "./fileStore";
import supabaseStore from "./supabaseStore";

// Picks where votes are saved:
//  - Supabase, when SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set (the online version)
//  - a local file (data/votes.json) for testing on your own computer
//  - nothing on Vercel without Supabase, because Vercel cannot keep files
export function getStore() {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return supabaseStore;
  if (process.env.VERCEL) return null;
  return fileStore;
}
