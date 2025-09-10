import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { FirestoreEntry, listenToFeed } from "../utils/firestore";
import { likePost, commentOnPost } from "../utils/social";

const MOCK_USER_ID = "demoUser";

export default function FeedScreen() {
  const [entries, setEntries] = useState<FirestoreEntry[]>([]);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const unsub = listenToFeed(setEntries);
    return () => unsub(); // cleanup on unmount
  }, []);

  //   useEffect(() => {
  //     loadEntries();
  //   }, []);

  //   const loadEntries = async () => {
  //     const snap = await getDocs(collection(db, "feed"));
  //     setEntries(
  //       snap.docs.map((d) => ({
  //         id: d.id,
  //         date: d.data().date,
  //         quest: d.data().quest,
  //         note: d.data().note,
  //         photoUrl: d.data().photoUrl,
  //         user: d.data().user,
  //         likes: d.data().likes || [],
  //         comments: d.data().comments || [],
  //       }))
  //     );
  //   };

  const handleLike = async (id: string) => {
    await likePost(id, MOCK_USER_ID);
    // loadEntries();
  };

  const handleComment = async (id: string) => {
    if (!comment) return;
    await commentOnPost(id, MOCK_USER_ID, comment);
    setComment("");
    // loadEntries();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Community Feed</Text>
      <FlatList
        data={entries}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.quest}>Quest: {item.quest}</Text>
            {item.note && <Text style={styles.note}>{item.note}</Text>}
            {item.photoUrl && (
              <Image source={{ uri: item.photoUrl }} style={styles.img} />
            )}
            <TouchableOpacity onPress={() => handleLike(item.id)}>
              <Text style={styles.likeBtn}>Like</Text>
            </TouchableOpacity>
            <FlatList
              data={item.comments ?? []}
              keyExtractor={(_, idx) => idx.toString()}
              renderItem={({ item }) => (
                <Text>
                  {item.user}: {item.text}
                </Text>
              )}
            />
            <TextInput
              placeholder="Add comment..."
              value={comment}
              onChangeText={setComment}
              onSubmitEditing={() => handleComment(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FDFCF7" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  card: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  date: { fontSize: 14, color: "#888" },
  quest: { fontSize: 16, fontWeight: "600", marginTop: 4 },
  note: { fontSize: 14, marginTop: 4 },
  img: { width: "100%", height: 150, borderRadius: 10, marginTop: 8 },
  likeBtn: { color: "#2196F3", marginTop: 8 },
});
