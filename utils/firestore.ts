import { db } from "../firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

export interface FirestoreEntry {
  id: string;
  date: string;
  quest: string;
  note?: string;
  photoUrl?: string;
  user?: string;
  likes?: string[];
  comments?: { user: string; text: string; date: string }[];
}

export async function addFeedEntry(entry: FirestoreEntry) {
  try {
    await addDoc(collection(db, "feed"), entry);
  } catch (err) {
    console.error("Error adding feed entry", err);
  }
}

export async function getFeedEntries(): Promise<FirestoreEntry[]> {
  try {
    const q = query(collection(db, "feed"), orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data() as FirestoreEntry);
  } catch (err) {
    console.error("Error fetching feed", err);
    return [];
  }
}

export function listenToFeed(callback: (entries: any[]) => void) {
  const q = query(collection(db, "feed"), orderBy("date", "desc"));
  const unsub = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });
  return unsub; // call unsub() to stop listening
}
