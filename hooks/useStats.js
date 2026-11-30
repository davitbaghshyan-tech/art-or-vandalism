"use client";

import { useCallback, useEffect, useState } from "react";

// Loads the results and refreshes them every few seconds while the tab is open.
export default function useStats(intervalMs = 5000) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/stats", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load the results");
      setData(json);
      setError("");
    } catch (e) {
      setError(e.message || "Could not load the results");
    }
  }, []);

  useEffect(() => {
    load();
    const refresh = () => {
      if (document.visibilityState === "visible") load();
    };
    const id = setInterval(refresh, intervalMs);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load, intervalMs]);

  return { data, error };
}
