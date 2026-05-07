import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface StatBarProps {
  label: string;
  home: number;
  away: number;
  unit?: string;
}

export default function StatBar({ label, home, away, unit = '' }: StatBarProps) {
  const total = home + away;
  const hw = total > 0 ? (home / total) * 100 : 50;

  return (
    <View style={styles.container}>
      <Text style={styles.homeVal}>{home}{unit}</Text>
      <View style={styles.barWrap}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.bar}>
          <View style={[styles.fillH, { width: `${hw}%` }]} />
          <View style={[styles.fillA, { width: `${100 - hw}%` }]} />
        </View>
      </View>
      <Text style={styles.awayVal}>{away}{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 10 },
  homeVal: { color: Colors.teal, fontSize: 14, fontFamily: 'Raleway_900Black', width: 44, textAlign: 'right' },
  barWrap: { flex: 1, alignItems: 'center', gap: 5 },
  label: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_600SemiBold' },
  bar: { flexDirection: 'row', width: '100%', height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.05)' },
  fillH: { backgroundColor: Colors.teal, height: 8 },
  fillA: { backgroundColor: Colors.amber, height: 8 },
  awayVal: { color: Colors.amber, fontSize: 14, fontFamily: 'Raleway_900Black', width: 44 },
});
