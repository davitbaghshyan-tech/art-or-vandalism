import { promises as fs } from "fs";
import path from "path";

// Local testing only: votes are saved in data/votes.json
const FILE = path.join(process.cwd(), "data", "votes.json");
let queue = Promise.resolve(); // one write at a time

async function read() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

async function write(votes) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(votes, null, 2));
}

function locked(task) {
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}

const fileStore = {
  addVote({ artworkId, choice, voterId }) {
    return locked(async () => {
      const votes = await read();
      const existing = votes.find((v) => v.artworkId === artworkId && v.voterId === voterId);
      if (existing) return { duplicate: true, choice: existing.choice };
      votes.push({ artworkId, choice, voterId, createdAt: new Date().toISOString() });
      await write(votes);
      return { ok: true };
    });
  },

  async getCounts() {
    const counts = {};
    for (const v of await read()) {
      counts[v.artworkId] = counts[v.artworkId] || { art: 0, vandalism: 0 };
      counts[v.artworkId][v.choice] += 1;
    }
    return counts;
  },

  async getVoterVotes(voterId) {
    const mine = {};
    for (const v of await read()) if (v.voterId === voterId) mine[v.artworkId] = v.choice;
    return mine;
  },
};

export default fileStore;
