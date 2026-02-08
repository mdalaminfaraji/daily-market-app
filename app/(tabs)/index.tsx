import { ProductCard } from "@/components/ui/ProductCard";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Mock data for products
const PRODUCTS = [
  {
    id: "1",
    name: "Fresh Apples",
    price: 3.5,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "2",
    name: "Organic Bananas",
    price: 1.2,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1603833665858-e61d17a8622e?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "3",
    name: "Carrots",
    price: 1.8,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "4",
    name: "Broccoli",
    price: 2.5,
    unit: "head",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "5",
    name: "Tomatoes",
    price: 2.2,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    id: "6",
    name: "Cucumbers",
    price: 1.5,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=300&h=300",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const renderProduct = ({ item }: { item: any }) => (
    <ProductCard product={item} onPress={() => {}} />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.text }]}>
              Good Morning,
            </Text>
            <Text style={[styles.userName, { color: theme.tint }]}>
              Shopper
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: theme.background }]}
          >
            <IconSymbol size={24} name="bell.fill" color={theme.icon} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: "#f5f5f5" }]}>
          <IconSymbol size={20} name="magnifyingglass" color="#888" />
          <TextInput
            placeholder="Search fresh products..."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.quickPurchaseCard, { backgroundColor: theme.tint }]}
            onPress={() => router.push("/quick-purchase")}
          >
            <View style={styles.quickTextContainer}>
              <Text style={styles.quickTitle}>Quick Purchase</Text>
              <Text style={styles.quickSubtitle}>
                Buy your daily essentials in one tap
              </Text>
            </View>
            <View style={styles.quickIconBg}>
              <IconSymbol size={32} name="bolt.fill" color={theme.tint} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Categories (Horizontal Scroll) */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Categories
          </Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: theme.tint }]}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesList}
        >
          {["Fruits", "Vegetables", "Dairy", "Bakery", "Meat"].map(
            (cat, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.categoryChip, { borderColor: theme.icon }]}
              >
                <Text style={[styles.categoryText, { color: theme.text }]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ),
          )}
        </ScrollView>

        {/* Featured Products */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Featured Products
          </Text>
        </View>

        <View style={styles.productsGrid}>
          <FlatList
            data={PRODUCTS}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            scrollEnabled={false} // Since it's inside a ScrollView
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? 40 : 0,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  greeting: {
    fontSize: 16,
    fontWeight: "500",
    opacity: 0.7,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#eee",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  quickActions: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  quickPurchaseCard: {
    padding: 20,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  quickTextContainer: {
    flex: 1,
  },
  quickTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  quickSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
  },
  quickIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
  },
  categoriesList: {
    paddingLeft: 16,
    marginBottom: 24,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    backgroundColor: "transparent",
  },
  categoryText: {
    fontWeight: "500",
  },
  productsGrid: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: "space-between",
  },
});
