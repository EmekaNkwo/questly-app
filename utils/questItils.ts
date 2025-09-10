import quests from "../data/quest.json";

export interface Quest {
  id: number;
  category: string;
  prompt: string;
  emoji?: string;
}

export function getTodayQuest(category?: string): Quest {
  const pool = category
    ? quests.filter((q) => q.category === category)
    : quests;
  const today = new Date().toISOString().split("T")[0];
  const seed = today.split("-").reduce((acc, val) => acc + parseInt(val), 0);
  const index = seed % pool.length;
  return pool[index] as Quest;
}
