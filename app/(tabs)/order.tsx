import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { OrderItem, useCart } from "@/context/CartContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
    FlatList,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderScreen() {
  const { order, handleAdjustQuantity, selectedItems, totalAmount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const filteredData = order.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.englishName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderItem = ({ item }: { item: OrderItem }) => {
    return (
      <View style={[styles.card, { backgroundColor: theme.background }]}>
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <Text style={[styles.name, { color: theme.text }]}>
              {item.name}
            </Text>
            <Text style={[styles.englishName, { color: theme.icon }]}>
              {item.englishName}
            </Text>
            <Text style={[styles.price, { color: theme.tint }]}>
              {item.isPricePerPiece
                ? `${item.pricePerPiece}৳ / pc`
                : `${item.perKgPrice}৳ / kg`}
            </Text>
          </View>

          <View style={styles.actionContainer}>
            {item.quantity > 0 ? (
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={[styles.qtBtn, { borderColor: theme.icon }]}
                  onPress={() =>
                    handleAdjustQuantity(
                      item.id,
                      item.isPricePerPiece ? -1 : -250,
                    )
                  }
                >
                  <IconSymbol name="minus" size={16} color={theme.text} />
                </TouchableOpacity>
                <Text style={[styles.qtText, { color: theme.text }]}>
                  {item.isPricePerPiece
                    ? `${item.quantity}`
                    : item.quantity >= 1000
                      ? `${item.quantity / 1000}kg`
                      : `${item.quantity}g`}
                </Text>
                <TouchableOpacity
                  style={[styles.qtBtn, { borderColor: theme.icon }]}
                  onPress={() =>
                    handleAdjustQuantity(
                      item.id,
                      item.isPricePerPiece ? 1 : 250,
                    )
                  }
                >
                  <IconSymbol name="plus" size={16} color={theme.text} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: theme.tint }]}
                onPress={() =>
                  handleAdjustQuantity(item.id, item.isPricePerPiece ? 1 : 250)
                }
              >
                <Text style={styles.addBtnText}>ADD</Text>
              </TouchableOpacity>
            )}
            {item.total > 0 && (
              <Text style={[styles.itemTotal, { color: theme.text }]}>
                {Math.round(item.total)}৳
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          Vegetable Market
        </Text>
        <Text style={[styles.subtitle, { color: theme.icon }]}>
          Fresh from the farm
        </Text>
      </View>

      <View style={[styles.searchBar, { backgroundColor: "#f0f0f0" }]}>
        <IconSymbol name="magnifyingglass" size={20} color="#888" />
        <TextInput
          style={styles.input}
          placeholder="Search vegetables..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <IconSymbol name="xmark.circle.fill" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />

      {/* Mini Cart Summary if items selected (Optional - or users rely on Tab bar badge) */}
      {selectedItems.length > 0 && (
        <View
          style={[
            styles.miniCart,
            { borderTopColor: "#eee", backgroundColor: theme.background },
          ]}
        >
          <Text style={[styles.miniCartText, { color: theme.text }]}>
            {selectedItems.length} items | {Math.round(totalAmount)}৳
          </Text>
          {/* Note: The user navigates to "Cart" tab to checkout, so no button needed here strictly, 
                   but a visual cue is good. */}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: Platform.OS === "android" ? 40 : 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: "#000",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  cardContent: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  englishName: {
    fontSize: 14,
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "500",
  },
  actionContainer: {
    alignItems: "flex-end",
    minWidth: 100,
  },
  addBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  qtBtn: {
    padding: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  qtText: {
    minWidth: 40,
    textAlign: "center",
    fontWeight: "600",
  },
  itemTotal: {
    marginTop: 6,
    fontWeight: "bold",
    fontSize: 12,
  },
  miniCart: {
    padding: 12,
    borderTopWidth: 1,
    alignItems: "center",
  },
  miniCartText: {
    fontWeight: "600",
    fontSize: 14,
  },
});
