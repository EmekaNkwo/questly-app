import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { getTodayQuest, Quest } from "../utils/questItils";
import { addJournalEntry, updateStreak } from "../utils/storage";
import { addFeedEntry } from "../utils/firestore";
import { addXP } from "../utils/gamification";

const categories = [
  "All",
  "Kindness",
  "Curiosity",
  "Fun",
  "Social",
  "Self-Discovery",
];

export default function HomeScreen() {
  const [quest, setQuest] = useState<Quest | null>(null);
  const [category, setCategory] = useState<string>("All");

  useEffect(() => {
    setQuest(getTodayQuest(category === "All" ? undefined : category));
  }, [category]);

  const handleStart = async () => {
    const today = new Date().toDateString();
    if (!quest) return;

    await addJournalEntry({
      id: Date.now().toString(),
      date: today,
      quest: quest.prompt,
      category: quest.category,
    });
    await addFeedEntry({
      id: Date.now().toString(),
      date: today,
      quest: quest.prompt,
      note: "Started adventure!", // later allow user note
      user: "demoUser", // replace with Firebase Auth user
    });

    const streak = await updateStreak();

    await addXP("demoUser", 10);
    Alert.alert(
      "Adventure Started 🚀",
      `Quest logged!\nYour current streak: ${streak} days`
    );
  };

  if (!quest) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Quest</Text>

      <Picker
        selectedValue={category}
        onValueChange={setCategory}
        style={styles.picker}
      >
        {categories.map((cat) => (
          <Picker.Item key={cat} label={cat} value={cat} />
        ))}
      </Picker>

      <View style={styles.card}>
        <Text style={styles.category}>{quest.category}</Text>
        <Text style={styles.prompt}>{quest.prompt}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Start Adventure 🚀</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FDFCF7",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#333" },
  picker: { width: "100%", backgroundColor: "#fff", marginBottom: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    width: "100%",
  },
  category: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#888",
  },
  prompt: { fontSize: 20, color: "#222" },
  button: {
    marginTop: 30,
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
