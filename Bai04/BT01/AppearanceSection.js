import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';

export function AppearanceSection({
  settings,
  copy,
  theme,
  baseFontSize,
  onChangeField,
}) {
  const sizes = [
    { key: 'small', label: copy.small },
    { key: 'medium', label: copy.medium },
    { key: 'large', label: copy.large },
  ];

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.label, { color: theme.muted, fontSize: baseFontSize - 2 }]}>
        {copy.fontSize}
      </Text>
      <View style={styles.row}>
        {sizes.map((item) => {
          const active = settings.fontSize === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => onChangeField('fontSize', item.key)}
              style={[
                styles.chip,
                {
                  borderColor: active ? theme.primary : theme.border,
                  backgroundColor: active ? theme.primary : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? '#ffffff' : theme.text, fontSize: baseFontSize - 1 },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text, fontSize: baseFontSize }]}>
          {copy.darkMode}
        </Text>
        <Switch
          value={settings.darkMode}
          onValueChange={(val) => onChangeField('darkMode', val)}
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text, fontSize: baseFontSize }]}>
          {copy.notifications}
        </Text>
        <Switch
          value={settings.notificationsEnabled}
          onValueChange={(val) => onChangeField('notificationsEnabled', val)}
        />
      </View>

      <View style={[styles.previewBox, { borderColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: baseFontSize }}>
          {copy.previewText}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 14 },
  label: { fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  chip: { flex: 1, paddingVertical: 9, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  chipText: { fontWeight: '600' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  switchLabel: { fontWeight: '500', flex: 1, paddingRight: 12 },
  previewBox: { marginTop: 10, padding: 12, borderRadius: 10, borderWidth: 1, borderStyle: 'dashed' },
});