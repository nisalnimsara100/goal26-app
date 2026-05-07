import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import TeamBadge from './TeamBadge';

interface H2HRowProps {
  year: string;
  homeCode: string;
  awayCode: string;
  score: string;
  winner: string;
  homeColor?: string;
  awayColor?: string;
  drawColor?: string;
}

export default function H2HRow({
  year,
  homeCode,
  awayCode,
  score,
  winner,
  homeColor = Colors.teal,
  awayColor = Colors.red,
  drawColor = Colors.amber,
}: H2HRowProps) {
  const wColor = winner === 'draw' ? drawColor : winner === 'home' ? homeColor : awayColor;

  return (
    <View style={styles.container}>
      <View style={styles.yearBox}>
        <Ionicons name="calendar" size={10} color={Colors.textMuted} />
        <Text style={styles.yearText}>{year}</Text>
      </View>
      <TeamBadge code={homeCode} size="sm" />
      <Text style={styles.codeText}>{homeCode}</Text>
      <View style={[styles.scoreBox, { borderColor: wColor, backgroundColor: wColor + '18' }]}>
        <Text style={[styles.scoreText, { color: wColor }]}>{score}</Text>
      </View>
      <Text style={[styles.codeText, { textAlign: 'right' }]}>{awayCode}</Text>
      <TeamBadge code={awayCode} size="sm" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg,
    borderRadius: 14, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: Colors.border, gap: 8,
  },
  yearBox: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 8 },
  yearText: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_700Bold' },
  codeText: { flex: 1, color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_700Bold' },
  scoreBox: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1 },
  scoreText: { fontSize: 15, fontFamily: 'Raleway_900Black' },
});
