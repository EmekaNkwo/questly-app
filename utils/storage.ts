import AsyncStorage from "@react-native-async-storage/async-storage";

export interface JournalEntry {
  id: string;
  date: string;
  quest: string;
  category: string;
  note?: string;
  photo?: string;
}

export async function addJournalEntry(entry: JournalEntry) {
  const stored = await AsyncStorage.getItem("journal");
  const entries: JournalEntry[] = stored ? JSON.parse(stored) : [];
  const updated = [entry, ...entries];
  await AsyncStorage.setItem("journal", JSON.stringify(updated));
}

export async function getJournalEntries(): Promise<JournalEntry[]> {
  const stored = await AsyncStorage.getItem("journal");
  return stored ? JSON.parse(stored) : [];
}

export async function updateStreak() {
  const stored = await AsyncStorage.getItem("streakData");
  let data = stored ? JSON.parse(stored) : { streak: 0, lastDate: null };

  const today = new Date().toDateString();
  if (data.lastDate === today) return data.streak; // already logged today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (data.lastDate === yesterday.toDateString()) {
    data.streak += 1;
  } else {
    data.streak = 1;
  }

  data.lastDate = today;
  await AsyncStorage.setItem("streakData", JSON.stringify(data));
  return data.streak;
}

export async function getStreak(): Promise<number> {
  const stored = await AsyncStorage.getItem("streakData");
  return stored ? JSON.parse(stored).streak : 0;
}
