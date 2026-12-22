import AsyncStorage from '@react-native-async-storage/async-storage';

const TRIPS_KEY = '@gps_app_trips_v1';

export async function loadTrips() {
  try {
    const raw = await AsyncStorage.getItem(TRIPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

export async function saveTrips(trips) {
  try {
    await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  } catch (_) {}
}