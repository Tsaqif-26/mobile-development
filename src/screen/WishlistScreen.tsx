import React, { useState, useEffect } from "react";
import { View, Button, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function WishlistScreen() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    const load = async () => {
      const [ids, meta] = await AsyncStorage.multiGet([
        "@app:wishlist",
        "@app:wishlistMeta",
      ]);
      if (ids[1]) setWishlist(JSON.parse(ids[1]));
    };
    load();
  }, []);

  const toggle = async (id: number) => {
    let next = wishlist.includes(id)
      ? wishlist.filter((x) => x !== id)
      : [...wishlist, id];
    setWishlist(next);
    await AsyncStorage.multiSet([
      ["@app:wishlist", JSON.stringify(next)],
      ["@app:wishlistMeta", JSON.stringify({ count: next.length, updatedAt: Date.now() })],
    ]);
  };

  return (
    <View>
      <Text>Wishlist: {JSON.stringify(wishlist)}</Text>
      <Button title="Toggle Product 1" onPress={() => toggle(1)} />
    </View>
  );
}
