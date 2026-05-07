import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import TeamBadge from './TeamBadge';

interface ScorerRowProps {
  rank: number;
  name: string;
  code: string;
  goals: number;
  assists: number;
}

export default function ScorerRow({
  rank,
  name,
  code,
  goals,
  assists,
}: ScorerRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.rankText}>#{rank}</Text>
      <TeamBadge code={code} size="sm" />
      <Text style={styles.nameText}>{name}</Text>
      <View style={styles.statsContainer}>
        <View style={styles.statPill}>
          <MaterialCommunityIcons name="soccer" size={10} color={Colors.teal} />
          <Text style={styles.goalCount}>{goals}</Text>
        </View>
        <View style={[styles.statPill, styles.assistPill]}>
          <MaterialCommunityIcons name="shoe-sneaker" size={10} color={Colors.brand} />
          <Text style={styles.assistCount}>{assists}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: Colors.border, 
    gap: 10,
    backgroundColor: Colors.cardBg,
  },
  rankText: { color: Colors.brand, fontSize: 13, fontFamily: 'Raleway_900Black', width: 24 },
  nameText: { color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_600SemiBold', flex: 1 },
  statsContainer: { flexDirection: 'row', gap: 6 },
  statPill: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    backgroundColor: Colors.teal + '18', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 50, 
    borderWidth: 1, 
    borderColor: Colors.teal + '40' 
  },
  assistPill: {
    backgroundColor: Colors.brand + '18',
    borderColor: Colors.brand + '40'
  },
  goalCount: { color: Colors.teal, fontSize: 12, fontFamily: 'Raleway_800ExtraBold' },
  assistCount: { color: Colors.brand, fontSize: 12, fontFamily: 'Raleway_800ExtraBold' },
});
