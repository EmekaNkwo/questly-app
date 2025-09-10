import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { connectIAP, getProducts, buyProduct } from "../utils/purchases";
import { IAPItemDetails } from "expo-in-app-purchases";

export default function PacksScreen() {
  const [products, setProducts] = useState<IAPItemDetails[]>([]);

  useEffect(() => {
    (async () => {
      await connectIAP();
      const prods = await getProducts();
      setProducts(prods ?? []);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Premium Adventure Packs</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.productId}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.packName}>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>{item.price}</Text>
            <TouchableOpacity
              style={styles.buyBtn}
              onPress={() => buyProduct(item.productId)}
            >
              <Text style={styles.buyText}>Buy</Text>
            </TouchableOpacity>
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
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  packName: { fontSize: 18, fontWeight: "600" },
  buyBtn: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buyText: { color: "#fff", fontWeight: "bold" },
});
