import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image } from "expo-image";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

export default function LoadingScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const spinValue = useRef(new Animated.Value(0)).current;
  const fadeValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in
    Animated.timing(fadeValue, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Spin loop
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View style={[styles.content, { opacity: fadeValue }]}>
        <View style={styles.logoContainer}>
          <Animated.View
            style={{ transform: [{ rotate: spin }], position: "absolute" }}
          >
            <View style={[styles.circle, { borderColor: theme.tint }]} />
          </Animated.View>
          <View style={styles.iconWrapper}>
            <Image
              source={require("@/assets/images/daily-market-loading-logo.png")}
              style={{ width: 110, height: 110 }}
              contentFit="contain"
            />
          </View>
        </View>

        <Text style={[styles.appName, { color: theme.text }]}>
          Daily Market
        </Text>
        <Text style={[styles.tagline, { color: theme.icon }]}>
          Freshness Delivered Daily
        </Text>

        <View style={styles.loadingDots}>
          {/* Simple Loading Indicator */}
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor: theme.tint,
                transform: [{ scale: fadeValue }],
              },
            ]}
          />
          <Animated.View
            style={[styles.dot, { backgroundColor: theme.tint, opacity: 0.6 }]}
          />
          <Animated.View
            style={[styles.dot, { backgroundColor: theme.tint, opacity: 0.3 }]}
          />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
  },
  logoContainer: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderStyle: "dashed",
    position: "absolute",
  },
  iconWrapper: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 48,
  },
  loadingDots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
