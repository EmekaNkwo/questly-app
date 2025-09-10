import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { getUserXP, getLeaderboard } from "../utils/gamification";
import { calculateLevel, getUnlockedBadges } from "../utils/gamification";

const MOCK_USER_ID = "demoUser"; // replace with Firebase Auth

export default function ProfileScreen() {
  const [xp, setXP] = useState(0);
  const [leaderboard, setLeaderboard] = useState<
    { user: string; xp: number }[]
  >([]);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      const userXP = await getUserXP(MOCK_USER_ID);
      setXP(userXP);
      setLevel(calculateLevel(userXP));
      setBadges(getUnlockedBadges(userXP));
      const lb = await getLeaderboard();
      setLeaderboard(lb);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.streak}>XP: {xp}</Text>
      <Text style={styles.level}>Level: {level}</Text>

      <Text style={styles.subtitle}>Badges</Text>
      {badges.length === 0 ? (
        <Text>No badges unlocked yet</Text>
      ) : (
        badges.map((b, idx) => (
          <Text key={idx} style={styles.badge}>
            {b}
          </Text>
        ))
      )}

      <Text style={styles.subtitle}>Leaderboard</Text>
      <FlatList
        data={leaderboard}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item, index }) => (
          <Text style={styles.leaderItem}>
            {index + 1}. {item.user} — {item.xp} XP
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FDFCF7" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  streak: { fontSize: 18, marginBottom: 15 },
  level: { fontSize: 18, marginBottom: 15 },
  subtitle: { fontSize: 20, fontWeight: "600", marginBottom: 10 },
  badge: { fontSize: 16, color: "green", marginBottom: 4 },
  leaderItem: { fontSize: 16, marginBottom: 6 },
});
