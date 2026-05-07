import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import TeamBadge from './TeamBadge';

interface UpcomingMatchCardProps {
  home: string;
  away: string;
  date: string;
  time: string;
  comp: string;
  isNext?: boolean;
}

export default function UpcomingMatchCard({
  home,
  away,
  date,
  time,
  comp,
  isNext = false,
}: UpcomingMatchCardProps) {
  return (
    <TouchableOpacity style={[styles.upCard, isNext && styles.upCardActive]} activeOpacity={0.85}>
      {isNext && <View style={styles.upNextStrip} />}
      <View style={styles.upHeader}>
        <MaterialCommunityIcons name="shield-outline" size={10} color={Colors.textSecondary} />
        <Text style={styles.upComp}>{comp}</Text>
        {isNext && <View style={styles.nextPill}><Text style={styles.nextPillText}>NEXT</Text></View>}
      </View>
      <View style={styles.upTeams}>
        <View style={styles.upTeam}>
          <TeamBadge code={home} size="md" />
          <Text style={styles.upAbbr}>{home}</Text>
        </View>
        <View style={styles.upVsBox}>
          <Text style={styles.upVs}>VS</Text>
        </View>
        <View style={styles.upTeam}>
          <TeamBadge code={away} size="md" />
          <Text style={styles.upAbbr}>{away}</Text>
        </View>
      </View>
      <View style={styles.upFooter}>
        <View style={styles.upDateRow}>
          <Ionicons name="calendar-outline" size={10} color={Colors.textSecondary} />
          <Text style={styles.upDate}>{date}</Text>
        </View>
        <Text style={[styles.upTime, isNext && { color: Colors.brand }]}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  upCard: {
    width: 160, backgroundColor: Colors.cardBg, borderRadius: 20, padding: 14,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', gap: 0,
  },
  upCardActive: {
    borderColor: Colors.brand,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    shadowColor: Colors.brand, shadowOpacity: 0.3, shadowRadius: 14, shadowOffset: { width: 0, height: 0 },
  },
  upNextStrip: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: Colors.brand },
  upHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 14 },
  upComp: { color: Colors.textSecondary, fontSize: 9, fontFamily: 'Raleway_700Bold', letterSpacing: 1, textTransform: 'uppercase', flex: 1 },
  nextPill: { backgroundColor: Colors.brand, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 50 },
  nextPillText: { color: Colors.white, fontSize: 7, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
  upTeams: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  upTeam: { alignItems: 'center', gap: 5 },
  upAbbr: { color: Colors.textPrimary, fontSize: 10, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
  upVsBox: { backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 8 },
  upVs: { color: Colors.textSecondary, fontSize: 9, fontFamily: 'Raleway_900Black', letterSpacing: 1 },
  upFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  upDateRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  upDate: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_600SemiBold' },
  upTime: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold' },
});
