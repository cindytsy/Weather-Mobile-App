import { WeatherData } from "../types/weather";

export type WeatherTheme = {
  colors: [string, string, ...string[]];
  emoji: string;
  label: string;
};

export function getWeatherTheme(weather: WeatherData | null): WeatherTheme {
  const condition = weather?.weather?.[0]?.main?.toLowerCase() || "";
  const currentHour = getCityHour(weather);

  const isNight = currentHour !== null && (currentHour >= 19 || currentHour < 6);

  if (isNight) {
    return {
      colors: ["#020024", "#090979", "#003973"],
      emoji: "🌙",
      label: "Night",
    };
  }

  if (condition.includes("rain") || condition.includes("drizzle")) {
    return {
      colors: ["#0f2027", "#203a43", "#2c5364"],
      emoji: "🌧️",
      label: "Rainy",
    };
  }

  if (condition.includes("thunder")) {
    return {
      colors: ["#232526", "#414345"],
      emoji: "⛈️",
      label: "Stormy",
    };
  }

  if (condition.includes("cloud")) {
    return {
      colors: ["#536976", "#292e49"],
      emoji: "☁️",
      label: "Cloudy",
    };
  }

  if (condition.includes("snow")) {
    return {
      colors: ["#e6dada", "#274046"],
      emoji: "❄️",
      label: "Snowy",
    };
  }

  if (condition.includes("clear")) {
    return {
      colors: ["#2193b0", "#6dd5ed", "#b2fefa"],
      emoji: "☀️",
      label: "Sunny",
    };
  }

  return {
    colors: ["#134e5e", "#71b280"],
    emoji: "🌊",
    label: "Ocean Breeze",
  };
}

function getCityHour(weather: WeatherData | null) {
  if (!weather) return null;

  const nowInCity = new Date((Date.now() / 1000 + weather.timezone) * 1000);
  return nowInCity.getUTCHours();
}
