import { ProductCard } from "@/components/ui/ProductCard";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Stack } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock data for quick purchase items (essentials)
const QUICK_ITEMS = [
  {
    id: "1",
    name: "Milk",
    price: 2.5,
    unit: "L",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "2",
    name: "Eggs",
    price: 4.2,
    unit: "doz",
    image:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "3",
    name: "Bread",
    price: 3.0,
    unit: "loaf",
    image:
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "4",
    name: "Bananas",
    price: 1.2,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1603833665858-e61d17a8622e?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "5",
    name: "Potatoes",
    price: 2.0,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "6",
    name: "Onions",
    price: 1.5,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=300&h=300",
  },
];

export default function QuickPurchaseScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const renderItem = ({ item }: { item: any }) => (
    <ProductCard product={item} onPress={() => {}} />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Stack.Screen
        options={{ title: "Quick Purchase", headerBackTitle: "Home" }}
      />

      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          Start Your Daily Essentials
        </Text>
        <Text style={[styles.subtitle, { color: theme.icon }]}>
          Tap to quickly add to cart
        </Text>
      </View>

      <FlatList
        data={QUICK_ITEMS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.floatingCart}>
        <TouchableOpacity
          style={[styles.checkoutButton, { backgroundColor: theme.tint }]}
        >
          <IconSymbol size={24} name="cart.fill" color="#fff" />
          <Text style={styles.checkoutText}>View Cart (3 items)</Text>
          <Text style={styles.totalText}>$12.50</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100, // Space for floating button
  },
  row: {
    justifyContent: "space-between",
  },
  floatingCart: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "transparent",
  },
  checkoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
    flex: 1,
  },
  totalText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
