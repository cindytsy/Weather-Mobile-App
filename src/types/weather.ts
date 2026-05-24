export type TemperatureUnit = "C" | "F";

export type WeatherCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

export type WeatherData = {
  coord: {
    lon: number;
    lat: number;
  };
  weather: WeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility?: number;
  wind: {
    speed: number;
    deg?: number;
  };
  dt: number;
  timezone: number;
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
};

export type ForecastItem = {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: WeatherCondition[];
  wind: {
    speed: number;
    deg?: number;
  };
  visibility?: number;
  dt_txt: string;
};

export type ForecastApiResponse = {
  list: ForecastItem[];
  city: {
    name: string;
    country: string;
    timezone: number;
  };
};
