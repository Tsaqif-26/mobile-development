import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TTL = 10 * 60 * 1000; // 10 menit

export default function ProductDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id === 0) {
      navigation.reset({ index: 0, routes: [{ name: 'TopTabs' }] });
      return;
    }

    const load = async () => {
      const key = `@product_detail:${id}`;
      try {
        const raw = await AsyncStorage.getItem(key);
        if (raw) {
          const { value, ttl_product } = JSON.parse(raw);
          if (Date.now() - ttl_product < TTL) {
            setProduct(value);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.error("Corrupted cache:", e);
        await AsyncStorage.removeItem(key);
      }

      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const json = await res.json();
        setProduct(json);
        await AsyncStorage.setItem(
          key,
          JSON.stringify({ value: json, ttl_product: Date.now() })
        );
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigation]);

  if (loading) return <ActivityIndicator />;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20 }}>{product?.title}</Text>
      <Text>{product?.description}</Text>
      <Text>Harga: {product?.price}</Text>
    </View>
  );
}
