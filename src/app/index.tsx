import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";

import SearchBar from "../components/SearchBar";
import UnitToggle from "../components/UnitToggle";
import CurrentWeatherCard from "../components/CurrentWeatherCard";
import ForecastList from "../components/ForecastList";
import RecentSearches from "../components/RecentSearches";
import LoadingState from "../components/LoadingState";
import ErrorMessage from "../components/ErrorMessage";

import { useWeather } from "../hooks/useWeather";
import { getWeatherTheme } from "../constants/weatherTheme";

export default function HomeScreen() {
  const {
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
  } = useWeather();

  const theme = getWeatherTheme(weather);

  return (
    <LinearGradient colors={theme.colors} style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={refreshWeather}
                tintColor="#ffffff"
              />
            }
          >
            <View style={styles.header}>
              <Text style={styles.logo}>{theme.emoji}</Text>
              <Text style={styles.title}>World Weather</Text>
              <Text style={styles.subtitle}>
                Your mobile weather companion with ocean-inspired design
              </Text>
            </View>

            <SearchBar
              city={city}
              onChangeCity={setCity}
              onSearch={() => searchWeatherByCity(city)}
              onUseLocation={searchWeatherByLocation}
              locationLoading={locationLoading}
            />

            <UnitToggle unit={unit} onChangeUnit={changeUnit} />

            {error ? <ErrorMessage message={error} /> : null}

            {loading && !weather ? (
              <LoadingState />
            ) : weather ? (
              <>
                <CurrentWeatherCard
                  weather={weather}
                  unit={unit}
                  theme={theme}
                />

                <ForecastList forecast={forecast} unit={unit} />

                <RecentSearches
                  cities={recentCities}
                  onSelectCity={searchWeatherByCity}
                />
              </>
            ) : null}

            <Text style={styles.footer}>
              Copyright © 2026 SIN YI TSANG All rights reserved.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 42,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    fontSize: 52,
    marginBottom: 4,
  },
  title: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
  },
  subtitle: {
    color: "#e9f8ff",
    fontSize: 15,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 21,
  },
  footer: {
    color: "#e9f8ff",
    textAlign: "center",
    marginTop: 30,
    fontSize: 13,
  },
});
