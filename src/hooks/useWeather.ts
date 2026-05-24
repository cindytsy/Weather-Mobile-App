import { useCallback, useEffect, useState } from "react";
import * as Location from "expo-location";

import {
  fetchForecastByCity,
  fetchForecastByCoords,
  fetchWeatherByCity,
  fetchWeatherByCoords,
} from "../services/weatherApi";
import {
  ForecastItem,
  TemperatureUnit,
  WeatherData,
} from "../types/weather";
import { getDailyForecast } from "../utils/weatherUtils";
import {
  loadRecentCities,
  saveRecentCity,
} from "../utils/storage";

export function useWeather() {
  const [city, setCity] = useState("Vancouver");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [recentCities, setRecentCities] = useState<string[]>([]);
  const [unit, setUnit] = useState<TemperatureUnit>("C");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState("");

  const updateRecentCities = useCallback(async (cityName: string) => {
    const updated = await saveRecentCity(cityName);
    setRecentCities(updated);
  }, []);

  const searchWeatherByCity = useCallback(
    async (cityName: string) => {
      const trimmedCity = cityName.trim();

      if (!trimmedCity) {
        setError("Please enter a city name.");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [currentData, forecastData] = await Promise.all([
          fetchWeatherByCity(trimmedCity),
          fetchForecastByCity(trimmedCity),
        ]);

        setWeather(currentData);
        setForecast(getDailyForecast(forecastData.list));
        setCity(currentData.name);
        await updateRecentCities(currentData.name);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to fetch weather data.");
      } finally {
        setLoading(false);
      }
    },
    [updateRecentCities]
  );

  const searchWeatherByLocation = useCallback(async () => {
    try {
      setLocationLoading(true);
      setLoading(true);
      setError("");

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setError("Location permission was denied. Please allow location access or search by city name.");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const [currentData, forecastData] = await Promise.all([
        fetchWeatherByCoords(latitude, longitude),
        fetchForecastByCoords(latitude, longitude),
      ]);

      setWeather(currentData);
      setForecast(getDailyForecast(forecastData.list));
      setCity(currentData.name);
      await updateRecentCities(currentData.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to get your location.");
    } finally {
      setLocationLoading(false);
      setLoading(false);
    }
  }, [updateRecentCities]);

  const refreshWeather = useCallback(async () => {
    if (weather?.name) {
      await searchWeatherByCity(weather.name);
    } else {
      await searchWeatherByCity(city);
    }
  }, [city, searchWeatherByCity, weather?.name]);

  const changeUnit = (newUnit: TemperatureUnit) => {
    setUnit(newUnit);
  };

  useEffect(() => {
    async function init() {
      const savedCities = await loadRecentCities();
      setRecentCities(savedCities);
      await searchWeatherByCity("Vancouver");
    }

    init();
  }, [searchWeatherByCity]);

  return {
    city,
    setCity,
    weather,
    forecast,
    recentCities,
    unit,
    loading,
    locationLoading,
    error,
    searchWeatherByCity,
    searchWeatherByLocation,
    refreshWeather,
    changeUnit,
  };
}
