import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { WeatherData, TemperatureUnit } from "../types/weather";
import { getClothingSuggestion } from "../utils/weatherUtils";

type Props = {
  weather: WeatherData;
  unit: TemperatureUnit;
};

export default function ClothingSuggestion({ weather, unit }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Clothing Suggestion</Text>
      <Text style={styles.text}>{getClothingSuggestion(weather, unit)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.20)",
    borderRadius: 20,
    padding: 16,
    marginTop: 6,
  },
  title: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 6,
  },
  text: {
    color: "#ecfbff",
    fontSize: 15,
    lineHeight: 22,
  },
});
