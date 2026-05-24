import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function LoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator color="#ffffff" size="large" />
      <Text style={styles.text}>Loading weather data...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    marginTop: 12,
    fontWeight: "700",
  },
});
