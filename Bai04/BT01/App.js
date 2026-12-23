import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { COPY, FONT_SCALE_MAP, THEMES } from './constants/settings';
import { useSettingsStorage } from './hooks/useSettingsStorage';
import { ProfileSection } from './components/ProfileSection';
import { AppearanceSection } from './components/AppearanceSection';
import { ConfirmResetModal } from './components/ConfirmResetModal';

function SettingsScreen() {
  const { settings, isLoaded, lastSavedAt, updateField, resetSettings } =
    useSettingsStorage();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const theme = settings && settings.darkMode ? THEMES.dark : THEMES.light;
  const copy = (settings && COPY[settings.language]) || COPY.vi;
  const baseFontSize = (settings && FONT_SCALE_MAP[settings.fontSize]) || 16;

  if (!isLoaded) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </SafeAreaView>
    );
  }

  const handleConfirmReset = async () => {
    try {
      setIsResetting(true);
      await resetSettings();
      setShowConfirm(false);
    } catch (error) {
      console.error('Reset settings failed:', error);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]} edges={['top', 'bottom']}>
      <StatusBar style={settings.darkMode ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={[styles.title, { color: theme.text }]}>{copy.title}</Text>
            <Text style={[styles.subtitle, { color: theme.muted }]}>{copy.subtitle}</Text>
          </View>
          {Boolean(lastSavedAt) && (
            <View style={[styles.badge, { backgroundColor: theme.primary }]}>
              <Text style={styles.badgeText}>{copy.savedBadge}</Text>
            </View>
          )}
        </View>

        <ProfileSection
          settings={settings}
          copy={copy}
          theme={theme}
          baseFontSize={baseFontSize}
          onChangeField={updateField}
        />

        <AppearanceSection
          settings={settings}
          copy={copy}
          theme={theme}
          baseFontSize={baseFontSize}
          onChangeField={updateField}
        />

        <TouchableOpacity
          disabled={isResetting}
          onPress={() => setShowConfirm(true)}
          style={[
            styles.resetBtn,
            { borderColor: theme.danger, opacity: isResetting ? 0.6 : 1 },
          ]}
        >
          <Text style={[styles.resetText, { color: theme.danger }]}>{copy.reset}</Text>
        </TouchableOpacity>
      </ScrollView>

      <ConfirmResetModal
        visible={showConfirm}
        copy={copy}
        theme={theme}
        onCancel={() => {
          if (!isResetting) setShowConfirm(false);
        }}
        onConfirm={handleConfirmReset}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16, paddingBottom: 32 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  headerTextWrap: { flex: 1 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
  resetBtn: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resetText: { fontSize: 16, fontWeight: '700' },
});