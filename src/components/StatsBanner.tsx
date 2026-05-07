import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface StatsBannerProps {
  trophyImg: any;
  title: string;
  stats: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value: string;
    color: string;
  }[];
}

export default function StatsBanner({ trophyImg, title, stats }: StatsBannerProps) {
  return (
    <View style={styles.statsBanner}>
      <Image source={trophyImg} style={styles.trophyImg} />
      <View style={styles.statsRight}>
        <View style={styles.statsHeaderRow}>
          <MaterialCommunityIcons name="trophy" size={14} color={Colors.amber} />
          <Text style={styles.statsTitle}>{title}</Text>
        </View>
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Ionicons name={stat.icon as any} size={14} color={stat.color} />
              <Text style={[styles.statVal, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLab}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsBanner: {
    flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)', overflow: 'hidden', alignItems: 'center',
  },
  trophyImg: { width: 90, height: 110, resizeMode: 'cover' },
  statsRight: { flex: 1, padding: 14 },
  statsHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  statsTitle: { color: Colors.white, fontSize: 14, fontFamily: 'Raleway_900Black' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statItem: { alignItems: 'center', gap: 2, width: '42%' },
  statVal: { fontSize: 20, fontFamily: 'Raleway_900Black' },
  statLab: { color: Colors.textSecondary, fontSize: 9, fontFamily: 'Raleway_600SemiBold', letterSpacing: 0.5 },
});
