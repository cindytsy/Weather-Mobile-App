import AsyncStorage from "@react-native-async-storage/async-storage";

const RECENT_CITIES_KEY = "recentCities";

export async function loadRecentCities(): Promise<string[]> {
  try {
    const value = await AsyncStorage.getItem(RECENT_CITIES_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export async function saveRecentCity(city: string): Promise<string[]> {
  const existingCities = await loadRecentCities();

  const updatedCities = [
    city,
    ...existingCities.filter(
      (item) => item.toLowerCase() !== city.toLowerCase()
    ),
  ].slice(0, 6);

  await AsyncStorage.setItem(
    RECENT_CITIES_KEY,
    JSON.stringify(updatedCities)
  );

  return updatedCities;
}
