import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { ForecastItem, TemperatureUnit } from "../types/weather";
import {
  convertTemperature,
  formatForecastDate,
  formatTemperature,
} from "../utils/weatherUtils";

type Props = {
  forecast: ForecastItem[];
  unit: TemperatureUnit;
};

export default function ForecastList({ forecast, unit }: Props) {
  if (!forecast.length) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.title}>5-Day Forecast</Text>

      <FlatList
        data={forecast}
        keyExtractor={(item) => item.dt.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const temp = convertTemperature(item.main.temp, unit);
          const min = convertTemperature(item.main.temp_min, unit);
          const max = convertTemperature(item.main.temp_max, unit);

          return (
            <View style={styles.card}>
              <Text style={styles.day}>{formatForecastDate(item.dt)}</Text>
              <Text style={styles.icon}>{getForecastEmoji(item.weather[0].main)}</Text>
              <Text style={styles.temp}>{formatTemperature(temp, unit)}</Text>
              <Text style={styles.range}>
                H {formatTemperature(max, unit)} / L {formatTemperature(min, unit)}
              </Text>
              <Text style={styles.desc}>{item.weather[0].main}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

function getForecastEmoji(condition: string) {
  const value = condition.toLowerCase();

  if (value.includes("rain") || value.includes("drizzle")) return "🌧️";
  if (value.includes("cloud")) return "☁️";
  if (value.includes("snow")) return "❄️";
  if (value.includes("thunder")) return "⛈️";
  if (value.includes("clear")) return "☀️";

  return "🌊";
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  title: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "900",
    marginBottom: 12,
  },
  card: {
    width: 138,
    backgroundColor: "rgba(255,255,255,0.20)",
    borderRadius: 24,
    padding: 16,
    marginRight: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.20)",
  },
  day: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
  icon: {
    fontSize: 34,
    marginVertical: 8,
  },
  temp: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "900",
  },
  range: {
    color: "#dff5ff",
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },
  desc: {
    color: "#ecfbff",
    fontSize: 13,
    marginTop: 5,
  },
});
