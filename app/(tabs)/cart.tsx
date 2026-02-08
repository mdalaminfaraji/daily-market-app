import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
    Alert,
    FlatList,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
  const { selectedItems, totalAmount, handleRemoveItem } = useCart();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleCheckout = () => {
    if (!name || !phone || !address) {
      Alert.alert(
        "Missing Information",
        "Please fill in all delivery details.",
      );
      return;
    }
    if (selectedItems.length === 0) {
      Alert.alert("Empty Cart", "Please add items to your cart first.");
      return;
    }

    // Simulate submission
    Alert.alert(
      "Order Confirmed",
      `Reference #${Math.floor(Math.random() * 10000)}\nTotal: ${totalAmount}৳\n\nWe will contact you at ${phone} shortly.`,
      [{ text: "OK" }],
    );
  };

  const renderCartItem = ({ item }: { item: any }) => (
    <View
      style={[
        styles.cartItem,
        { backgroundColor: theme.background, borderColor: "#eee" },
      ]}
    >
      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, { color: theme.text }]}>
          {item.name}
        </Text>
        <Text style={[styles.itemSub, { color: theme.icon }]}>
          {item.isPricePerPiece
            ? `${item.quantity} pcs @ ${item.pricePerPiece}৳`
            : `${item.quantity >= 1000 ? item.quantity / 1000 + "kg" : item.quantity + "g"} @ ${item.perKgPrice}৳`}
        </Text>
      </View>
      <Text style={[styles.itemPrice, { color: theme.text }]}>
        {Math.round(item.total)}৳
      </Text>
      <TouchableOpacity
        onPress={() => handleRemoveItem(item.id)}
        style={styles.deleteBtn}
      >
        <IconSymbol name="trash.fill" size={20} color="#ff4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: "#f9f9f9" }]}>
      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>My Cart</Text>
        <Text style={[styles.count, { color: theme.icon }]}>
          {selectedItems.length} Items
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Order Summary */}
        <View style={[styles.section, { backgroundColor: theme.background }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Order Items
          </Text>
          {selectedItems.length === 0 ? (
            <Text style={{ padding: 20, textAlign: "center", color: "#888" }}>
              Your cart is empty.
            </Text>
          ) : (
            <FlatList
              data={selectedItems}
              renderItem={renderCartItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          )}
          {selectedItems.length > 0 && (
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: theme.text }]}>
                Total Amount
              </Text>
              <Text style={[styles.totalValue, { color: theme.tint }]}>
                {Math.round(totalAmount)}৳
              </Text>
            </View>
          )}
        </View>

        {/* Delivery Form */}
        <View style={[styles.section, { backgroundColor: theme.background }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Delivery Details
          </Text>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>
            <TextInput
              style={[
                styles.input,
                { color: theme.text, backgroundColor: "#f5f5f5" },
              ]}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.text }]}>
              Mobile Number
            </Text>
            <TextInput
              style={[
                styles.input,
                { color: theme.text, backgroundColor: "#f5f5f5" },
              ]}
              placeholder="017..."
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.text }]}>Address</Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                { color: theme.text, backgroundColor: "#f5f5f5" },
              ]}
              placeholder="Complete address..."
              multiline
              value={address}
              onChangeText={setAddress}
            />
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={[styles.footer, { backgroundColor: theme.background }]}>
        <TouchableOpacity
          style={[
            styles.checkoutBtn,
            { backgroundColor: selectedItems.length > 0 ? theme.tint : "#ccc" },
          ]}
          onPress={handleCheckout}
          disabled={selectedItems.length === 0}
        >
          <Text style={styles.checkoutText}>
            Confirm Order - {Math.round(totalAmount)}৳
          </Text>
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
    paddingTop: Platform.OS === "android" ? 40 : 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  count: {
    fontSize: 16,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "500",
  },
  itemSub: {
    fontSize: 13,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  deleteBtn: {
    padding: 8,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontWeight: "500",
  },
  input: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  checkoutBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
