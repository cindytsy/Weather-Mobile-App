import React from "react";
import { StyleSheet, Text, View } from "react-native";

import WeatherInfoGrid from "./WeatherInfoGrid";
import ClothingSuggestion from "./ClothingSuggestion";

import { WeatherData, TemperatureUnit } from "../types/weather";
import { WeatherTheme } from "../constants/weatherTheme";
import {
  convertTemperature,
  formatTemperature,
  getWeatherDescription,
} from "../utils/weatherUtils";

type Props = {
  weather: WeatherData;
  unit: TemperatureUnit;
  theme: WeatherTheme;
};

export default function CurrentWeatherCard({ weather, unit, theme }: Props) {
  const temp = convertTemperature(weather.main.temp, unit);
  const feelsLike = convertTemperature(weather.main.feels_like, unit);

  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{theme.emoji}</Text>

      <Text style={styles.city}>
        {weather.name}, {weather.sys.country}
      </Text>

      <Text style={styles.temperature}>{formatTemperature(temp, unit)}</Text>

      <Text style={styles.description}>
        {getWeatherDescription(weather)}
      </Text>

      <Text style={styles.feelsLike}>
        Feels like {formatTemperature(feelsLike, unit)}
      </Text>

      <WeatherInfoGrid weather={weather} />

      <ClothingSuggestion weather={weather} unit={unit} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.20)",
    borderRadius: 30,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    marginBottom: 24,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 6,
  },
  city: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
  },
  temperature: {
    color: "#ffffff",
    fontSize: 70,
    fontWeight: "900",
    marginTop: 4,
  },
  description: {
    color: "#ecfbff",
    fontSize: 18,
    textTransform: "capitalize",
    marginTop: -2,
  },
  feelsLike: {
    color: "#dff5ff",
    fontSize: 15,
    marginTop: 8,
    marginBottom: 18,
  },
});
