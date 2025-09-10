import { db } from "../firebaseConfig";
import { doc, setDoc, getDoc } from "firebase/firestore";

export interface Pack {
  id: string;
  name: string;
  description: string;
  price: string;
  unlocked: boolean;
}

/**
 * Save unlocked pack for a user
 */
export async function unlockPack(userId: string, packId: string) {
  const ref = doc(db, "users", userId, "packs", packId);
  await setDoc(ref, { unlocked: true }, { merge: true });
}

/**
 * Fetch packs for a user
 */
export async function getUserPacks(
  userId: string
): Promise<Record<string, boolean>> {
  const ref = doc(db, "users", userId);
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data().packs ?? {} : {};
}
