import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  cities: string[];
  onSelectCity: (city: string) => void;
};

export default function RecentSearches({ cities, onSelectCity }: Props) {
  if (!cities.length) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Recent Searches</Text>

      <View style={styles.chips}>
        {cities.map((city) => (
          <Pressable
            key={city}
            style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
            onPress={() => onSelectCity(city)}
          >
            <Text style={styles.chipText}>{city}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "900",
    marginBottom: 12,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  chip: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginRight: 9,
    marginBottom: 9,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  chipText: {
    color: "#ffffff",
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
});
