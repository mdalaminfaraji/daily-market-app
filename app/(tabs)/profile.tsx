import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const menuItems = [
    { icon: "person.crop.circle", title: "My Account" },
    { icon: "bag", title: "Order History" },
    { icon: "heart", title: "Favorites" },
    { icon: "bell", title: "Notifications" },
    { icon: "gear", title: "Settings" },
    { icon: "info.circle", title: "Help & Support" },
  ];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
          }}
          style={styles.avatar}
        />
        <Text style={[styles.name, { color: theme.text }]}>John Doe</Text>
        <Text style={[styles.email, { color: theme.icon }]}>
          john.doe@example.com
        </Text>
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              {
                borderBottomColor:
                  index === menuItems.length - 1 ? "transparent" : "#eee",
              },
            ]}
          >
            <View style={styles.menuLeft}>
              {/* Note: using icons that map to IconSymbol. If not mapped, will show ? or fallback */}
              <IconSymbol
                name={item.icon === "bag" ? "cart.fill" : "house.fill"}
                size={22}
                color={theme.text}
              />
              <Text style={[styles.menuText, { color: theme.text }]}>
                {item.title}
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={theme.icon} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    padding: 30,
    paddingTop: Platform.OS === "android" ? 60 : 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
  },
  email: {
    fontSize: 16,
    marginTop: 4,
  },
  menuContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },
  logoutBtn: {
    margin: 20,
    marginTop: 40,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#ffebee",
    alignItems: "center",
  },
  logoutText: {
    color: "#d32f2f",
    fontWeight: "bold",
    fontSize: 16,
  },
});
