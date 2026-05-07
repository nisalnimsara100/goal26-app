import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import TeamBadge from '../../components/TeamBadge';

const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

type Team = { code: string; name: string; gp: number; w: number; d: number; l: number; gf: number; ga: number; pts: number; eliminated?: boolean };

const DATA: Record<string, Team[]> = {
  A: [
    { code: 'NED', name: 'Netherlands', gp: 3, w: 3, d: 0, l: 0, gf: 8, ga: 2, pts: 9 },
    { code: 'SEN', name: 'Senegal', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 5, pts: 4 },
    { code: 'ECU', name: 'Ecuador', gp: 3, w: 1, d: 0, l: 2, gf: 3, ga: 4, pts: 3, eliminated: true },
    { code: 'QAT', name: 'Qatar', gp: 3, w: 0, d: 0, l: 3, gf: 1, ga: 7, pts: 0, eliminated: true },
  ],
  B: [
    { code: 'ENG', name: 'England', gp: 3, w: 2, d: 1, l: 0, gf: 9, ga: 2, pts: 7 },
    { code: 'USA', name: 'USA', gp: 3, w: 1, d: 2, l: 0, gf: 5, ga: 4, pts: 5 },
    { code: 'IRA', name: 'Iran', gp: 3, w: 1, d: 0, l: 2, gf: 4, ga: 7, pts: 3, eliminated: true },
    { code: 'WAL', name: 'Wales', gp: 3, w: 0, d: 1, l: 2, gf: 1, ga: 6, pts: 1, eliminated: true },
  ],
  C: [
    { code: 'ARG', name: 'Argentina', gp: 3, w: 2, d: 0, l: 1, gf: 5, ga: 3, pts: 6 },
    { code: 'POL', name: 'Poland', gp: 3, w: 1, d: 1, l: 1, gf: 2, ga: 2, pts: 4 },
    { code: 'SAU', name: 'Saudi Arabia', gp: 3, w: 1, d: 0, l: 2, gf: 3, ga: 5, pts: 3, eliminated: true },
    { code: 'MEX', name: 'Mexico', gp: 3, w: 0, d: 1, l: 2, gf: 2, ga: 4, pts: 1, eliminated: true },
  ],
  D: [
    { code: 'FRA', name: 'France', gp: 3, w: 2, d: 0, l: 1, gf: 6, ga: 3, pts: 6 },
    { code: 'AUS', name: 'Australia', gp: 3, w: 1, d: 1, l: 1, gf: 3, ga: 4, pts: 4 },
    { code: 'DEN', name: 'Denmark', gp: 3, w: 1, d: 0, l: 2, gf: 1, ga: 3, pts: 3, eliminated: true },
    { code: 'TUN', name: 'Tunisia', gp: 3, w: 0, d: 1, l: 2, gf: 1, ga: 5, pts: 1, eliminated: true },
  ],
  E: [
    { code: 'ESP', name: 'Spain', gp: 3, w: 3, d: 0, l: 0, gf: 9, ga: 1, pts: 9 },
    { code: 'JPN', name: 'Japan', gp: 3, w: 2, d: 0, l: 1, gf: 4, ga: 4, pts: 6 },
    { code: 'GER', name: 'Germany', gp: 3, w: 1, d: 0, l: 2, gf: 6, ga: 5, pts: 3, eliminated: true },
    { code: 'CRC', name: 'Costa Rica', gp: 3, w: 0, d: 0, l: 3, gf: 3, ga: 11, pts: 0, eliminated: true },
  ],
  F: [
    { code: 'BRA', name: 'Brazil', gp: 3, w: 2, d: 1, l: 0, gf: 7, ga: 2, pts: 7 },
    { code: 'CHE', name: 'Switzerland', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 3, pts: 4 },
    { code: 'SRB', name: 'Serbia', gp: 3, w: 1, d: 0, l: 2, gf: 5, ga: 8, pts: 3, eliminated: true },
    { code: 'CMR', name: 'Cameroon', gp: 3, w: 0, d: 0, l: 3, gf: 2, ga: 6, pts: 0, eliminated: true },
  ],
  G: [
    { code: 'POR', name: 'Portugal', gp: 3, w: 2, d: 1, l: 0, gf: 6, ga: 2, pts: 7 },
    { code: 'URU', name: 'Uruguay', gp: 3, w: 1, d: 1, l: 1, gf: 3, ga: 3, pts: 4 },
    { code: 'KOR', name: 'South Korea', gp: 3, w: 1, d: 0, l: 2, gf: 4, ga: 6, pts: 3, eliminated: true },
    { code: 'GHA', name: 'Ghana', gp: 3, w: 0, d: 0, l: 3, gf: 2, ga: 7, pts: 0, eliminated: true },
  ],
  H: [
    { code: 'MAR', name: 'Morocco', gp: 3, w: 2, d: 1, l: 0, gf: 4, ga: 1, pts: 7 },
    { code: 'BEL', name: 'Belgium', gp: 3, w: 1, d: 1, l: 1, gf: 5, ga: 4, pts: 4 },
    { code: 'CRO', name: 'Croatia', gp: 3, w: 0, d: 2, l: 1, gf: 2, ga: 3, pts: 2, eliminated: true },
    { code: 'CAN', name: 'Canada', gp: 3, w: 0, d: 0, l: 3, gf: 1, ga: 6, pts: 0, eliminated: true },
  ],
};

export default function StandingsScreen() {
  const [activeGroup, setActiveGroup] = useState('A');
  const teams = DATA[activeGroup] ?? [];

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <SafeAreaView style={s.safe} edges={['top']}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <MaterialCommunityIcons name="podium-gold" size={24} color={Colors.brand} />
            <View>
              <Text style={s.headerTitle}>Group Stage</Text>
              <Text style={s.headerSub}>FIFA World Cup 2026™</Text>
            </View>
          </View>
          <View style={s.groupCountPill}>
            <Text style={s.groupCountText}>8 Groups · 32 Teams</Text>
          </View>
        </View>

        {/* Group selector */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.groupScroll}
        >
          {GROUPS.map((g) => (
            <TouchableOpacity
              key={g}
              style={[s.groupBtn, activeGroup === g && s.groupBtnActive]}
              onPress={() => setActiveGroup(g)}
              activeOpacity={0.8}
            >
              {activeGroup === g && (
                <MaterialCommunityIcons name="shield-star" size={11} color={Colors.white} />
              )}
              <Text style={[s.groupBtnText, activeGroup === g && s.groupBtnTextA]}>
                Group {g}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Table */}
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={s.table}>

            {/* Title bar */}
            <View style={s.tableTitleBar}>
              <View style={s.tableTitleLeft}>
                <MaterialCommunityIcons name="shield-crown-outline" size={16} color={Colors.brand} />
                <Text style={s.tableTitle}>GROUP {activeGroup} — STANDINGS</Text>
              </View>
              <View style={s.tableStatusRow}>
                <View style={s.legendItem}>
                  <View style={[s.legendDot, { backgroundColor: Colors.brand }]} />
                  <Text style={s.legendTxt}>Qualify</Text>
                </View>
                <View style={s.legendItem}>
                  <View style={[s.legendDot, { backgroundColor: Colors.red }]} />
                  <Text style={s.legendTxt}>Out</Text>
                </View>
              </View>
            </View>

            {/* Column headers */}
            <View style={s.colHeader}>
              <Text style={[s.col, { width: 28 }]}>#</Text>
              <Text style={[s.col, { flex: 1, paddingLeft: 8 }]}>TEAM</Text>
              <View style={s.statCols}>
                {['GP', 'W', 'D', 'L', 'GD', 'PTS'].map((c) => (
                  <Text key={c} style={[s.col, s.colCenter, { width: 32 }]}>{c}</Text>
                ))}
              </View>
            </View>

            {/* Team rows */}
            {teams.map((team, idx) => {
              const qualify = idx < 2;
              const gd = team.gf - team.ga;
              return (
                <TouchableOpacity
                  key={team.code}
                  style={[
                    s.teamRow,
                    qualify && s.teamRowQ,
                    team.eliminated && s.teamRowE,
                  ]}
                  activeOpacity={0.8}
                >
                  {/* Rank */}
                  <View style={[s.rankBadge, { backgroundColor: qualify ? Colors.brand + '22' : Colors.border }]}>
                    <Text style={[s.rankText, qualify && { color: Colors.brand }]}>{idx + 1}</Text>
                  </View>

                  {/* Team */}
                  <View style={s.teamInfo}>
                    <TeamBadge code={team.code} size="sm" />
                    <Text style={[s.teamName, team.eliminated && { color: Colors.textSecondary }]} numberOfLines={1}>
                      {team.name}
                    </Text>
                    {qualify && (
                      <MaterialCommunityIcons name="check-circle" size={12} color={Colors.teal} />
                    )}
                  </View>

                  {/* Stats */}
                  <View style={s.statCols}>
                    <Text style={[s.statNum, { width: 32 }]}>{team.gp}</Text>
                    <Text style={[s.statNum, { width: 32, color: Colors.teal }]}>{team.w}</Text>
                    <Text style={[s.statNum, { width: 32 }]}>{team.d}</Text>
                    <Text style={[s.statNum, { width: 32, color: Colors.red }]}>{team.l}</Text>
                    <Text style={[s.statNum, { width: 32, color: gd > 0 ? Colors.teal : gd < 0 ? Colors.red : Colors.textSecondary }]}>
                      {gd > 0 ? `+${gd}` : gd}
                    </Text>
                    <View style={[s.ptsBadge, { backgroundColor: team.eliminated ? Colors.border : Colors.brand + '22' }]}>
                      <Text style={[s.ptsText, team.eliminated && { color: Colors.textMuted }]}>{team.pts}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}

            {/* Footer note */}
            <View style={s.tableFooter}>
              <Ionicons name="information-circle-outline" size={13} color={Colors.textMuted} />
              <Text style={s.footerTxt}>Top 2 teams advance to Round of 16</Text>
            </View>
          </View>

          {/* Top Scorers mini card */}
          <View style={s.scorersCard}>
            <View style={s.scorersHeader}>
              <MaterialCommunityIcons name="soccer" size={16} color={Colors.teal} />
              <Text style={s.scorersTitle}>TOP SCORERS · WC 2026</Text>
            </View>
            {[
              { code: 'FRA', name: 'Kylian Mbappé', goals: 7, assists: 3 },
              { code: 'ARG', name: 'Lionel Messi', goals: 6, assists: 5 },
              { code: 'BRA', name: 'Neymar Jr.', goals: 5, assists: 2 },
              { code: 'ENG', name: 'Harry Kane', goals: 5, assists: 1 },
            ].map((p, i) => (
              <View key={p.name} style={s.scorerRow}>
                <Text style={s.scorerRank}>#{i + 1}</Text>
                <TeamBadge code={p.code} size="sm" />
                <Text style={s.scorerName}>{p.name}</Text>
                <View style={s.scorerStats}>
                  <View style={s.goalPill}>
                    <MaterialCommunityIcons name="soccer" size={10} color={Colors.teal} />
                    <Text style={s.goalCount}>{p.goals}</Text>
                  </View>
                  <View style={s.assistPill}>
                    <MaterialCommunityIcons name="shoe-sneaker" size={10} color={Colors.brand} />
                    <Text style={s.assistCount}>{p.assists}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.black },
  safe: { flex: 1 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { color: Colors.textPrimary, fontSize: 22, fontWeight: '900', letterSpacing: -0.5 },
  headerSub: { color: Colors.brand, fontSize: 11, fontWeight: '700', letterSpacing: 0.5, marginTop: 1 },
  groupCountPill: { backgroundColor: Colors.surface, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 50, borderWidth: 1, borderColor: Colors.border },
  groupCountText: { color: Colors.textSecondary, fontSize: 10, fontWeight: '600' },

  groupScroll: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  groupBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 50, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, marginRight: 8 },
  groupBtnActive: { backgroundColor: Colors.brand, borderColor: Colors.brand },
  groupBtnText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '600' },
  groupBtnTextA: { color: Colors.white, fontWeight: '700' },

  table: { marginHorizontal: 16, backgroundColor: Colors.surface, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, marginBottom: 16 },

  tableTitleBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  tableTitleLeft: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  tableTitle: { color: Colors.textPrimary, fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  tableStatusRow: { flexDirection: 'row', gap: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendTxt: { color: Colors.textSecondary, fontSize: 9, fontWeight: '600' },

  colHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  col: { color: Colors.textSecondary, fontSize: 9, fontWeight: '700', letterSpacing: 0.8, textTransform: 'uppercase' },
  colCenter: { textAlign: 'center' },
  statCols: { flexDirection: 'row', alignItems: 'center' },

  teamRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  teamRowQ: { borderLeftWidth: 3, borderLeftColor: Colors.brand },
  teamRowE: { opacity: 0.55, borderLeftWidth: 3, borderLeftColor: Colors.red },

  rankBadge: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 4 },
  rankText: { color: Colors.textSecondary, fontSize: 11, fontWeight: '800' },

  teamInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 4 },
  teamName: { color: Colors.textPrimary, fontSize: 12, fontWeight: '600', flex: 1 },

  statNum: { textAlign: 'center', color: Colors.textSecondary, fontSize: 12, fontWeight: '600' },
  ptsBadge: { width: 32, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  ptsText: { color: Colors.brand, fontSize: 13, fontWeight: '900' },

  tableFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, padding: 10, borderTopWidth: 1, borderTopColor: Colors.border },
  footerTxt: { color: Colors.textMuted, fontSize: 10, fontWeight: '500' },

  scorersCard: { marginHorizontal: 16, backgroundColor: Colors.surface, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  scorersHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  scorersTitle: { color: Colors.textPrimary, fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  scorerRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 10 },
  scorerRank: { color: Colors.brand, fontSize: 13, fontWeight: '900', width: 24 },
  scorerName: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600', flex: 1 },
  scorerStats: { flexDirection: 'row', gap: 6 },
  goalPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.teal + '18', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 50, borderWidth: 1, borderColor: Colors.teal + '40' },
  goalCount: { color: Colors.teal, fontSize: 12, fontWeight: '800' },
  assistPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.brand + '18', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 50, borderWidth: 1, borderColor: Colors.brand + '40' },
  assistCount: { color: Colors.brand, fontSize: 12, fontWeight: '800' },
});
