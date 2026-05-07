import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import TeamBadge from './TeamBadge';

interface StandingsRowProps {
  rank: number;
  code: string;
  name: string;
  gp: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  pts: number;
  qualify: boolean;
  eliminated?: boolean;
}

export default function StandingsRow({
  rank,
  code,
  name,
  gp,
  w,
  d,
  l,
  gf,
  ga,
  pts,
  qualify,
  eliminated = false,
}: StandingsRowProps) {
  const gd = gf - ga;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        qualify && styles.rowQualify,
        eliminated && styles.rowEliminated,
      ]}
      activeOpacity={0.8}
    >
      {/* Rank */}
      <View style={[styles.rankBadge, { backgroundColor: qualify ? Colors.brand + '22' : Colors.border }]}>
        <Text style={[styles.rankText, qualify && { color: Colors.brand }]}>{rank}</Text>
      </View>

      {/* Team */}
      <View style={styles.teamInfo}>
        <TeamBadge code={code} size="sm" />
        <Text style={[styles.teamName, eliminated && { color: Colors.textSecondary }]} numberOfLines={1}>
          {name}
        </Text>
        {qualify && (
          <MaterialCommunityIcons name="check-circle" size={12} color={Colors.teal} />
        )}
      </View>

      {/* Stats */}
      <View style={styles.statCols}>
        <Text style={[styles.statNum, { width: 32 }]}>{gp}</Text>
        <Text style={[styles.statNum, { width: 32, color: Colors.teal }]}>{w}</Text>
        <Text style={[styles.statNum, { width: 32 }]}>{d}</Text>
        <Text style={[styles.statNum, { width: 32, color: Colors.red }]}>{l}</Text>
        <Text style={[styles.statNum, { width: 32, color: gd > 0 ? Colors.teal : gd < 0 ? Colors.red : Colors.textSecondary }]}>
          {gd > 0 ? `+${gd}` : gd}
        </Text>
        <View style={[styles.ptsBadge, { backgroundColor: eliminated ? Colors.border : Colors.brand + '22' }]}>
          <Text style={[styles.ptsText, eliminated && { color: Colors.textMuted }]}>{pts}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 12, 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: Colors.border,
    backgroundColor: Colors.cardBg,
  },
  rowQualify: { borderLeftWidth: 3, borderLeftColor: Colors.brand },
  rowEliminated: { opacity: 0.55, borderLeftWidth: 3, borderLeftColor: Colors.red },
  rankBadge: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 4 },
  rankText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_800ExtraBold' },
  teamInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 4 },
  teamName: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_600SemiBold', flex: 1 },
  statCols: { flexDirection: 'row', alignItems: 'center' },
  statNum: { textAlign: 'center', color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold' },
  ptsBadge: { width: 32, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  ptsText: { color: Colors.brand, fontSize: 12, fontFamily: 'Raleway_900Black' },
});
