"use client";

import { useCallback, useEffect, useState } from "react";

// Loads what the visitor already voted and sends new votes to /api/vote.
export default function useVote() {
  const [data, setData] = useState(null); // { overall, pieces, mine }
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/stats", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load");
      setData(json);
      setError("");
    } catch (e) {
      setError(e.message || "Could not load");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const vote = useCallback(async (artworkId, choice) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ artworkId, choice }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save your vote");
      setData((prev) => ({
        overall: json.overall,
        pieces: json.pieces,
        mine: { ...(prev?.mine || {}), [artworkId]: json.choice },
      }));
      return json;
    } catch (e) {
      setError(e.message || "Could not save your vote");
      return null;
    } finally {
      setBusy(false);
    }
  }, []);

  return { data, error, busy, vote, reload: load };
}
