import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface MatchEventRowProps {
  min: number;
  player: string;
  type: string;
  iconName: string;
  color: string;
  teamCode: string;
}

export default function MatchEventRow({
  min,
  player,
  type,
  iconName,
  color,
  teamCode,
}: MatchEventRowProps) {
  return (
    <View style={[styles.container, { backgroundColor: color + '08', borderColor: color + '22' }]}>
      <View style={[styles.minBadge, { backgroundColor: color + '20', borderColor: color + '40' }]}>
        <Text style={[styles.minText, { color: color }]}>{min}&apos;</Text>
      </View>
      <View style={[styles.iconCircle, { backgroundColor: color + '18' }]}>
        <Ionicons name={iconName as any} size={16} color={color} />
      </View>
      <Text style={styles.playerName}>{player}</Text>
      <View style={[styles.teamBadge, { backgroundColor: color + '18', borderColor: color + '40' }]}>
        <Text style={[styles.teamText, { color: color }]}>{teamCode}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 13, borderRadius: 14, marginBottom: 8, borderWidth: 1,
    backgroundColor: Colors.cardBg, borderColor: Colors.border,
  },
  minBadge: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, borderWidth: 1 },
  minText: { fontSize: 12, fontFamily: 'Raleway_900Black' },
  iconCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  playerName: { flex: 1, color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_600SemiBold' },
  teamBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  teamText: { fontSize: 10, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
});
