import React, { createContext, useContext, useMemo, useState } from "react";

// Data reused from source
export const vegetables = [
  { id: 1, name: "বাঁধাকপি", englishName: "Cabbage", perKgPrice: 50 },
  { id: 2, name: "ফুলকপি", englishName: "Cauliflower", perKgPrice: 60 },
  { id: 3, name: "মুলা", englishName: "Radish", perKgPrice: 30 },
  { id: 4, name: "শালগম", englishName: "Turnip", perKgPrice: 35 },
  { id: 5, name: "গাজর", englishName: "Carrot", perKgPrice: 70 },
  { id: 6, name: "টমেটো", englishName: "Tomato", perKgPrice: 80 },
  { id: 7, name: "বেগুন", englishName: "Eggplant", perKgPrice: 60 },
  { id: 8, name: "শিম", englishName: "Flat Bean", perKgPrice: 100 },
  { id: 9, name: "মটরশুঁটি", englishName: "Green Peas", perKgPrice: 120 },
  {
    id: 10,
    name: "লাউ",
    englishName: "Bottle Gourd",
    pricePerPiece: 20,
    isPricePerPiece: true,
  },
  { id: 11, name: "ওলকপি", englishName: "Kohlrabi", perKgPrice: 55 },
  {
    id: 12,
    name: "কাঁচা কলা",
    englishName: "Green Banana",
    pricePerPiece: 5,
    isPricePerPiece: true,
  },
  { id: 13, name: "কুমড়া", englishName: "Pumpkin", perKgPrice: 45 },
  { id: 14, name: "পালং শাক", englishName: "Spinach", perKgPrice: 40 },
  { id: 15, name: "মেথি শাক", englishName: "Fenugreek Leaves", perKgPrice: 45 },
  { id: 16, name: "পটল", englishName: "Pointed Gourd", perKgPrice: 50 },
  { id: 17, name: "করলা", englishName: "Bitter Gourd", perKgPrice: 70 },
  { id: 18, name: "ঢেঁড়স", englishName: "Okra", perKgPrice: 60 },
  { id: 19, name: "ঝিঙা", englishName: "Ridge Gourd", perKgPrice: 50 },
  { id: 20, name: "চিচিঙ্গা", englishName: "Snake Gourd", perKgPrice: 55 },
  { id: 21, name: "কাঁকরোল", englishName: "Teasle Gourd", perKgPrice: 80 },
  { id: 22, name: "কচু", englishName: "Taro", perKgPrice: 40 },
  { id: 23, name: "বরবটি", englishName: "Long Beans", perKgPrice: 100 },
  { id: 24, name: "চাল কুমড়া", englishName: "Ash Gourd", perKgPrice: 50 },
  { id: 25, name: "আলু", englishName: "Potato", perKgPrice: 40 },
  { id: 26, name: "পেঁয়াজ", englishName: "Onion", perKgPrice: 60 },
  { id: 27, name: "রসুন", englishName: "Garlic", perKgPrice: 140 },
  { id: 28, name: "আদা", englishName: "Ginger", perKgPrice: 180 },
  {
    id: 29,
    name: "লেবু",
    englishName: "Lemon",
    pricePerPiece: 10,
    isPricePerPiece: true,
  },
  { id: 30, name: "কাঁচা মরিচ", englishName: "Green Chili", perKgPrice: 150 },
];

export const quantityOptions = [250, 500, 750, 1000, 2000, 3000, 4000, 5000];
export const pieceOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20];

export type OrderItem = (typeof vegetables)[0] & {
  quantity: number;
  total: number;
};

interface CartContextType {
  order: OrderItem[];
  handleQuantityChange: (id: number, quantity: number) => void;
  handleAdjustQuantity: (id: number, adjustment: number) => void;
  handleRemoveItem: (id: number) => void;
  selectedItems: OrderItem[];
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState<OrderItem[]>(
    vegetables.map((veg) => ({
      ...veg,
      quantity: 0,
      total: 0,
    })),
  );

  const handleQuantityChange = (id: number, quantity: number) => {
    setOrder((prevOrder) =>
      prevOrder.map((item) => {
        if (item.id !== id) return item;

        const newQuantity = quantity;
        const total = item.isPricePerPiece
          ? newQuantity * (item.pricePerPiece || 0)
          : (newQuantity / 1000) * (item.perKgPrice || 0);

        return {
          ...item,
          quantity: newQuantity,
          total,
        };
      }),
    );
  };

  const handleAdjustQuantity = (id: number, adjustment: number) => {
    const item = order.find((i) => i.id === id);
    if (!item) return;

    const currentQty = item.quantity;

    if (item.isPricePerPiece) {
      const newQty = Math.max(0, currentQty + (adjustment > 0 ? 1 : -1));
      handleQuantityChange(id, newQty);
    } else {
      let nearestOption = 0;
      // Logic to find nearest option or simply step through options
      // Simpler logic for mobile: if adjusting up, find next biggest option.
      // The original logic finds nearest to (current + adjustment).

      // Using original logic structure for consistency
      const target = currentQty + adjustment;
      if (target <= 0) {
        nearestOption = 0;
      } else {
        nearestOption = quantityOptions.reduce((prev, curr) => {
          return Math.abs(curr - target) < Math.abs(prev - target)
            ? curr
            : prev;
        });
        // Fallback if 0 is not in options but target is small
        if (target < quantityOptions[0] && adjustment > 0)
          nearestOption = quantityOptions[0];
        if (target < quantityOptions[0] && adjustment < 0) nearestOption = 0;
      }

      handleQuantityChange(id, nearestOption);
    }
  };

  const handleRemoveItem = (id: number) => {
    setOrder((prevOrder) =>
      prevOrder.map((item) =>
        item.id === id ? { ...item, quantity: 0, total: 0 } : item,
      ),
    );
  };

  const selectedItems = useMemo(() => {
    return order.filter((item) => item.quantity > 0);
  }, [order]);

  const totalAmount = useMemo(
    () => order.reduce((acc, item) => acc + item.total, 0),
    [order],
  );

  return (
    <CartContext.Provider
      value={{
        order,
        handleQuantityChange,
        handleAdjustQuantity,
        handleRemoveItem,
        selectedItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
