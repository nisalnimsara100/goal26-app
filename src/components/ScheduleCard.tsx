import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import TeamBadge from './TeamBadge';

interface ScheduleCardProps {
  time: string;
  status: string;
  home: string;
  away: string;
  venue: string;
  score?: string | null;
  onPress?: () => void;
}

export default function ScheduleCard({
  time,
  status,
  home,
  away,
  venue,
  score,
  onPress,
}: ScheduleCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.timeSection}>
        <Text style={styles.timeText}>{time}</Text>
        <View style={[styles.statusPill,
          status === 'SOON' ? { backgroundColor: Colors.amber + '22', borderColor: Colors.amber + '44' }
          : { backgroundColor: Colors.border, borderColor: Colors.border }
        ]}>
          <Text style={[styles.statusText, status === 'SOON' ? { color: Colors.amber } : { color: Colors.textMuted }]}>
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.teamsSection}>
        <TeamBadge code={home} size="sm" />
        <View style={styles.vsBlock}>
          <Text style={styles.matchupText}>{home} vs {away}</Text>
          <View style={styles.venueRow}>
            <Ionicons name="location-outline" size={10} color={Colors.textSecondary} />
            <Text style={styles.venueText}>{venue}</Text>
          </View>
        </View>
        <TeamBadge code={away} size="sm" />
      </View>

      {score ? (
        <View style={styles.scoreChip}>
          <Text style={styles.scoreChipText}>{score}</Text>
        </View>
      ) : (
        <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg,
    borderRadius: 16, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: Colors.border, gap: 10,
  },
  timeSection: { alignItems: 'center', gap: 4, width: 46 },
  timeText: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_800ExtraBold' },
  statusPill: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 50, borderWidth: 1 },
  statusText: { fontSize: 8, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
  divider: { width: 1, height: 36, backgroundColor: Colors.border },
  teamsSection: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  vsBlock: { flex: 1 },
  matchupText: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_700Bold', marginBottom: 2 },
  venueRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  venueText: { color: Colors.textSecondary, fontSize: 10 },
  scoreChip: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)', paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  scoreChipText: { color: Colors.brandLight, fontSize: 13, fontFamily: 'Raleway_900Black' },
});
