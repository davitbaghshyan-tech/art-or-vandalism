import { createClient } from "@supabase/supabase-js";

let client = null;

// SERVER ONLY. Uses the secret key, so never import this file in a "use client" component.
export function getSupabase() {
  if (!client) {
    client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
  }
  return client;
}
