import {
  ForecastItem,
  TemperatureUnit,
  WeatherData,
} from "..weather.js";

export function convertTemperature(celsius: number, unit: TemperatureUnit) {
  if (unit === "F") {
    return (celsius * 9) / 5 + 32;
  }

  return celsius;
}

export function formatTemperature(value: number, unit: TemperatureUnit) {
  return `${Math.round(value)}°${unit}`;
}

export function getWeatherDescription(weather: WeatherData) {
  return weather.weather[0]?.description || "Weather information unavailable";
}

export function formatVisibility(meters?: number) {
  if (!meters && meters !== 0) return "N/A";

  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

export function formatCityTime(unixSeconds: number, timezoneOffset: number) {
  const date = new Date((unixSeconds + timezoneOffset) * 1000);
  const hours = date.getUTCHours().toString().padStart(2, "0");
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");

  return `${hours}:${minutes}`;
}

export function formatForecastDate(unixSeconds: number) {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    weekday: "short",
  });
}

export function getDailyForecast(list: ForecastItem[]) {
  const dailyMap = new Map<string, ForecastItem>();

  list.forEach((item) => {
    const [date, time] = item.dt_txt.split(" ");

    if (time === "12:00:00" && !dailyMap.has(date)) {
      dailyMap.set(date, item);
    }
  });

  if (dailyMap.size < 5) {
    list.forEach((item) => {
      const [date] = item.dt_txt.split(" ");

      if (!dailyMap.has(date)) {
        dailyMap.set(date, item);
      }
    });
  }

  return Array.from(dailyMap.values()).slice(0, 5);
}

export function getClothingSuggestion(weather: WeatherData, unit: TemperatureUnit) {
  const tempC = weather.main.temp;
  const condition = weather.weather[0]?.main.toLowerCase() || "";
  const wind = weather.wind.speed;

  if (condition.includes("rain") || condition.includes("drizzle")) {
    return "Bring an umbrella, wear waterproof shoes, and choose a light rain jacket.";
  }

  if (condition.includes("snow")) {
    return "Wear a warm coat, scarf, gloves, and non-slip shoes.";
  }

  if (condition.includes("thunder")) {
    return "Stay indoors if possible and bring waterproof outerwear.";
  }

  if (tempC <= 3) {
    return "It is very cold. Wear a thick coat, scarf, gloves, and warm layers.";
  }

  if (tempC <= 10) {
    return "Wear a warm jacket or hoodie. Extra layers are recommended.";
  }

  if (tempC <= 18) {
    return "A light jacket, cardigan, or sweater should be comfortable.";
  }

  if (tempC <= 25) {
    return "Comfortable light clothing should be enough.";
  }

  if (wind >= 8) {
    return "It may feel windy. Wear a light jacket and secure loose items.";
  }

  return "Wear breathable clothes, stay hydrated, and remember sunscreen.";
}
