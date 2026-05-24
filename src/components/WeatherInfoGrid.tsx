import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { WeatherData } from "../types/weather";
import { formatCityTime, formatVisibility } from "../utils/weatherUtils";

type Props = {
  weather: WeatherData;
};

export default function WeatherInfoGrid({ weather }: Props) {
  const items = [
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
    },
    {
      label: "Wind",
      value: `${weather.wind.speed} m/s`,
    },
    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
    },
    {
      label: "Visibility",
      value: formatVisibility(weather.visibility),
    },
    {
      label: "Sunrise",
      value: formatCityTime(weather.sys.sunrise, weather.timezone),
    },
    {
      label: "Sunset",
      value: formatCityTime(weather.sys.sunset, weather.timezone),
    },
  ];

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.label} style={styles.box}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  box: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  label: {
    color: "#d9f3ff",
    fontSize: 13,
    fontWeight: "600",
  },
  value: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 5,
  },
});
