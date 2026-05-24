import {
  ForecastApiResponse,
  WeatherData,
} from "/weather-mobile-app/types/weather.ts";

const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

function checkApiKey() {
  if (!API_KEY) {
    throw new Error(
      "Missing OpenWeather API key. Please add EXPO_PUBLIC_OPENWEATHER_API_KEY to your .env file and restart the Expo server."
    );
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    const message =
      data?.message ||
      "Unable to fetch weather data. Please check the city name and try again.";

    throw new Error(capitalizeFirstLetter(message));
  }

  return data;
}

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  checkApiKey();

  const encodedCity = encodeURIComponent(city);

  return fetchJson<WeatherData>(
    `${WEATHER_URL}?q=${encodedCity}&appid=${API_KEY}&units=metric`
  );
}

export async function fetchForecastByCity(city: string): Promise<ForecastApiResponse> {
  checkApiKey();

  const encodedCity = encodeURIComponent(city);

  return fetchJson<ForecastApiResponse>(
    `${FORECAST_URL}?q=${encodedCity}&appid=${API_KEY}&units=metric`
  );
}

export async function fetchWeatherByCoords(
  lat: number,
  lon: number
): Promise<WeatherData> {
  checkApiKey();

  return fetchJson<WeatherData>(
    `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
}

export async function fetchForecastByCoords(
  lat: number,
  lon: number
): Promise<ForecastApiResponse> {
  checkApiKey();

  return fetchJson<ForecastApiResponse>(
    `${FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
}

function capitalizeFirstLetter(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
