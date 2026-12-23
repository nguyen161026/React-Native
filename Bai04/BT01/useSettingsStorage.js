import { useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_SETTINGS, STORAGE_KEY } from '../constants/settings';

export function useSettingsStorage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && active) {
          const parsed = JSON.parse(raw);
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      } finally {
        if (active) setIsLoaded(true);
      }
    }

    loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const persistSettings = useCallback(async (nextSettings) => {
    setSettings(nextSettings);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
    setLastSavedAt(Date.now());
  }, []);

  const updateField = useCallback(
    async (key, value) => {
      const next = { ...settings, [key]: value };
      await persistSettings(next);
    },
    [settings, persistSettings]
  );

  const resetSettings = useCallback(async () => {
    await persistSettings(DEFAULT_SETTINGS);
  }, [persistSettings]);

  return {
    settings,
    isLoaded,
    lastSavedAt,
    updateField,
    resetSettings,
  };
}