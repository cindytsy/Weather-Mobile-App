# Weather Forecasting Mobile App

## Purpose

World Weather is a mobile application built with React Native and Expo. The app allows users to search for weather information by city name or use their current location to view real-time weather data. It is designed to provide a simple, clean, and user-friendly way to check current weather conditions and upcoming forecasts.

This project was created to demonstrate mobile app development skills, API integration, component-based design, and responsive user interface design using React Native.

## Features

- Search weather by city name
- Use current location to get local weather
- Display current temperature, humidity, wind speed, and weather condition
- Show weather icons and descriptions
- Display sunrise and sunset time
- Display 5-day weather forecast
- Recent search history
- Weather-based background or theme
- Clothing suggestion based on weather conditions
- Responsive design for different mobile screen sizes
- Smooth and user-friendly interface

## Technologies Used

- React Native
- Expo
- Expo Router
- JavaScript/ TypeScript
- OpenWeatherMap API
- AsyncStorage
- Expo Location

## API Used

This app uses the OpenWeatherMap API to fetch real-time weather data.

OpenWeatherMap API: https://openweathermap.org/api

## Installation Instructions

### 1. Clone the repository

```bash
git clone your-github-repository-link
```

### 2. Go into the project folder

```bash
cd weather-mobile-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install required Expo packages

```bash
npx expo install expo-location
```

If the app uses recent search history, install AsyncStorage:

```bash
npm install @react-native-async-storage/async-storage
```

### 5. Create an environment file

Create a `.env` file in the root folder of the project.

Add your OpenWeatherMap API key:

```env
EXPO_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your real API key.

### 6. Start the app

```bash
npx expo start
```

Then scan the QR code using Expo Go on your mobile device.

## How to Use the App

1. Open the app using Expo Go.
2. Enter a city name in the search bar.
3. Press the search button to view the weather information.
4. Use the location button to get weather data based on your current location.
5. View current weather, forecast, clothing suggestions, and other weather details.

## Project Structure

```txt
weather-mobile-app/
│
├── src/
│   ├── app/
│   │   ├──_layout.tsx
│   │   └──index.tsx
│   │
│   ├── components/
│   │   ├── ClothingSuggestion.tsx
│   │   ├── CurrentWeatherCard.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── ForecastList.tsx
│   │   ├── LoadingState.tsx
│   │   ├── RecentSearches.tsx
│   │   ├── SearchBar.tsx
│   │   ├── UnitToggle.tsx
│   │   └── WeatherInfoGrid.tsx
│   │
│   ├── hooks/
│   │   └── useWeather.ts
│   │
│   ├── services/
│   │   └── weatherApi.ts
│   │
│   ├── utils/
│   │   └── storage.ts
│   │   └── WeatherUtils.ts
│   │
│   └── types/
│       └── weather.ts
│
├── assets/
├── node_modules
├── .env
├── app.json
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── AdditionalNotes.md
```

## Main Functionality

The app fetches weather data from OpenWeatherMap based on the user's search input or current GPS location. The data is then displayed in a clear mobile-friendly layout, including current conditions, forecast information, and helpful suggestions.

## Challenges and Learning

During this project, I learned how to:

- Build a mobile app using React Native and Expo
- Connect a mobile app to an external weather API
- Use device location services
- Store recent searches locally using AsyncStorage
- Organize code into components, hooks, services, and utilities
- Improve mobile UI design and responsiveness
- Debug dependency and package installation issues

## Future Improvements

Possible future improvements include:

- Add hourly weather forecast
- Add severe weather alerts
- Add dark mode
- Add more detailed weather charts
- Allow users to save favourite cities
- Improve animations and transitions
- Add multiple language support

## Author

Created by SIN YI TSANG.

## Copyright

Copyright © 2026 SIN YI TSANG. All rights reserved.
