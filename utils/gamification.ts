import { db } from "../firebaseConfig";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  increment,
  updateDoc,
} from "firebase/firestore";

const USERS_COLLECTION = "users";

export async function addXP(userId: string, amount: number) {
  const ref = doc(db, USERS_COLLECTION, userId);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, { xp: amount });
  } else {
    await updateDoc(ref, { xp: increment(amount) });
  }
}

export async function getUserXP(userId: string): Promise<number> {
  const ref = doc(db, USERS_COLLECTION, userId);
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data().xp ?? 0 : 0;
}

export async function getLeaderboard(): Promise<
  { user: string; xp: number }[]
> {
  const colRef = collection(db, USERS_COLLECTION);
  const snap = await getDocs(colRef);
  const allUsers: { user: string; xp: number }[] = [];
  snap.forEach((docSnap) => {
    const data = docSnap.data();
    allUsers.push({ user: docSnap.id, xp: data.xp ?? 0 });
  });
  return allUsers.sort((a, b) => b.xp - a.xp).slice(0, 10); // top 10
}

export function calculateLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 50)) + 1; // e.g. LVL 1 at 0XP, LVL 2 ~200XP
}

export function getUnlockedBadges(xp: number): string[] {
  const badges: { threshold: number; label: string }[] = [
    { threshold: 50, label: "✨ First 50 XP" },
    { threshold: 200, label: "🔥 200 XP Streaker" },
    { threshold: 500, label: "🌟 500 XP Explorer" },
    { threshold: 1000, label: "🏆 1K XP Champion" },
  ];
  return badges.filter((b) => xp >= b.threshold).map((b) => b.label);
}
