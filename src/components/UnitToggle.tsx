import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TemperatureUnit } from "../types/weather";

type Props = {
  unit: TemperatureUnit;
  onChangeUnit: (unit: TemperatureUnit) => void;
};

export default function UnitToggle({ unit, onChangeUnit }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.option, unit === "C" && styles.activeOption]}
        onPress={() => onChangeUnit("C")}
      >
        <Text style={[styles.text, unit === "C" && styles.activeText]}>°C</Text>
      </Pressable>

      <Pressable
        style={[styles.option, unit === "F" && styles.activeOption]}
        onPress={() => onChangeUnit("F")}
      >
        <Text style={[styles.text, unit === "F" && styles.activeText]}>°F</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 999,
    padding: 5,
    marginBottom: 16,
  },
  option: {
    paddingVertical: 9,
    paddingHorizontal: 26,
    borderRadius: 999,
  },
  activeOption: {
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  text: {
    color: "#e9f8ff",
    fontWeight: "900",
    fontSize: 16,
  },
  activeText: {
    color: "#0d4f69",
  },
});
