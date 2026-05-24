import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Props = {
  city: string;
  onChangeCity: (value: string) => void;
  onSearch: () => void;
  onUseLocation: () => void;
  locationLoading: boolean;
};

export default function SearchBar({
  city,
  onChangeCity,
  onSearch,
  onUseLocation,
  locationLoading,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Search City</Text>

      <TextInput
        value={city}
        onChangeText={onChangeCity}
        placeholder="e.g. Vancouver, Tokyo, London"
        placeholderTextColor="#cceaf5"
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSearch}
      />

      <View style={styles.buttonRow}>
        <Pressable style={({ pressed }) => [styles.searchButton, pressed && styles.pressed]} onPress={onSearch}>
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.locationButton, pressed && styles.pressed]}
          onPress={onUseLocation}
          disabled={locationLoading}
        >
          {locationLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>Use My Location</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 26,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  label: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.44)",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: "#ffffff",
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: "rgba(255,255,255,0.10)",
  },
  buttonRow: {
    flexDirection: "row",
  },
  searchButton: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.28)",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    marginRight: 8,
  },
  locationButton: {
    flex: 1.35,
    backgroundColor: "rgba(0,0,0,0.24)",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    marginLeft: 8,
    minHeight: 48,
    justifyContent: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 15,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
});
