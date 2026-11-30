// Turns two vote counts into percentages.
export function calculatePercentages(art, vandalism) {
  const total = art + vandalism;
  if (total === 0) return { art: 0, vandalism: 0, total: 0 };
  const artPct = Math.round((art / total) * 100);
  return { art: artPct, vandalism: 100 - artPct, total };
}

function summarize(artVotes, vandalismVotes) {
  const p = calculatePercentages(artVotes, vandalismVotes);
  return { artVotes, vandalismVotes, total: p.total, artPct: p.art, vandalismPct: p.vandalism };
}

// counts = { [artworkId]: { art, vandalism } }  ->  overall numbers + numbers for each picture
export function buildStats(counts, artworks) {
  let art = 0;
  let vandalism = 0;
  const pieces = {};
  for (const a of artworks) {
    const c = counts[a.id] || { art: 0, vandalism: 0 };
    art += c.art;
    vandalism += c.vandalism;
    pieces[a.id] = summarize(c.art, c.vandalism);
  }
  return { overall: summarize(art, vandalism), pieces };
}
