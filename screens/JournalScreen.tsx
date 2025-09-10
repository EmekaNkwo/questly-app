import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { uploadPhoto } from "../utils/storageUpload";
import { addFeedEntry } from "../utils/firestore";

interface Entry {
  id: string;
  date: string;
  note: string;
  photo?: string;
  quest?: string;
}

export default function JournalScreen() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<string | undefined>();
  const [quest, setQuest] = useState<string | undefined>();

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const stored = await AsyncStorage.getItem("journal");
    if (stored) setEntries(JSON.parse(stored));
  };

  const saveEntries = async (newEntries: Entry[]) => {
    setEntries(newEntries);
    await AsyncStorage.setItem("journal", JSON.stringify(newEntries));
  };

  const MOCK_USER_ID = "demoUser";

  const addEntry = async () => {
    let photoUrl: string | undefined;

    if (photo) {
      photoUrl = (await uploadPhoto(photo, MOCK_USER_ID)) ?? undefined;
    }

    const newEntry: Entry = {
      id: Date.now().toString(),
      date: new Date().toDateString(),
      note,
      photo: photoUrl,
    };

    const updated = [newEntry, ...entries];
    saveEntries(updated);

    // Sync to community feed
    await addFeedEntry({
      id: Date.now().toString(),
      date: newEntry.date,
      quest: "Custom Note Adventure",
      note: newEntry.note,
      photoUrl,
      user: MOCK_USER_ID,
    });

    setNote("");
    setPhoto(undefined);
  };

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adventure Journal</Text>

      <TextInput
        style={styles.input}
        placeholder="Write a quick note..."
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity style={styles.photoBtn} onPress={pickPhoto}>
        <Text style={styles.photoBtnText}>Add Photo 📸</Text>
      </TouchableOpacity>
      {photo && <Image source={{ uri: photo }} style={styles.preview} />}

      <TouchableOpacity style={styles.addBtn} onPress={addEntry}>
        <Text style={styles.addBtnText}>Save Entry ✨</Text>
      </TouchableOpacity>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.entry}>
            <Text style={styles.entryDate}>{item.date}</Text>
            <Text style={styles.entryQuest}>Quest: {item.quest}</Text>
            <Text style={styles.entryNote}>{item.note}</Text>
            {item.photo && (
              <Image source={{ uri: item.photo }} style={styles.entryImg} />
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FDFCF7" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  photoBtn: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  photoBtnText: { color: "#fff" },
  preview: { width: 100, height: 100, borderRadius: 8, marginBottom: 10 },
  addBtn: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  addBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  entry: {
    marginBottom: 15,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  entryDate: { fontSize: 14, color: "#555", marginBottom: 4 },
  entryQuest: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  entryNote: { fontSize: 16 },
  entryImg: { width: 200, height: 120, marginTop: 8, borderRadius: 8 },
});
