import { db } from "../firebaseConfig";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";

export async function likePost(postId: string, userId: string) {
  const ref = doc(db, "feed", postId);
  await updateDoc(ref, { likes: arrayUnion(userId) });
}

export async function commentOnPost(
  postId: string,
  userId: string,
  text: string
) {
  const ref = doc(db, "feed", postId);
  await updateDoc(ref, {
    comments: arrayUnion({
      user: userId,
      text,
      date: new Date().toISOString(),
    }),
  });
}
