import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  message: string;
};

export default function ErrorMessage({ message }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "rgba(255,80,80,0.24)",
    borderRadius: 20,
    padding: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  title: {
    color: "#ffffff",
    fontWeight: "900",
    marginBottom: 4,
  },
  message: {
    color: "#ffecec",
    lineHeight: 20,
  },
});
