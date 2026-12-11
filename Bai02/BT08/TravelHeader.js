import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TravelHeader({ title, subtitle, onOpenDrawer }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onOpenDrawer} style={styles.menuBtn}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>
      <View style={styles.textBox}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F766E',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  menuBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  textBox: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#CCFBF1',
    fontSize: 12,
    marginTop: 2,
  },
});