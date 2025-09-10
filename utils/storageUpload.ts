import { storage } from "../firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import * as FileSystem from "expo-file-system";

export async function uploadPhoto(
  uri: string,
  userId: string
): Promise<string | null> {
  try {
    const response = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    const buffer = Buffer.from(response, "base64");
    const filename = `${userId}/${Date.now()}.jpg`;
    const storageRef = ref(storage, `photos/${filename}`);
    await uploadBytes(storageRef, buffer);
    return await getDownloadURL(storageRef);
  } catch (err) {
    console.error("Upload failed", err);
    return null;
  }
}
