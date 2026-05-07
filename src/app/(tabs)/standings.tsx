import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import TeamBadge from '../../components/TeamBadge';
import StandingsRow from '../../components/StandingsRow';
import ScorerRow from '../../components/ScorerRow';
import SectionHeader from '../../components/SectionHeader';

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
    { code: 'ARG', name: 'Argentina', gp: 3, w: 2, d: 1, l: 0, gf: 6, ga: 2, pts: 7 },
    { code: 'MEX', name: 'Mexico', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 3, pts: 4 },
    { code: 'POL', name: 'Poland', gp: 3, w: 1, d: 0, l: 2, gf: 3, ga: 5, pts: 3, eliminated: true },
    { code: 'SAU', name: 'Saudi Arabia', gp: 3, w: 0, d: 1, l: 2, gf: 2, ga: 5, pts: 1, eliminated: true },
  ],
  D: [
    { code: 'FRA', name: 'France', gp: 3, w: 3, d: 0, l: 0, gf: 9, ga: 1, pts: 9 },
    { code: 'AUS', name: 'Australia', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 5, pts: 4 },
    { code: 'DEN', name: 'Denmark', gp: 3, w: 0, d: 2, l: 1, gf: 2, ga: 4, pts: 2, eliminated: true },
    { code: 'TUN', name: 'Tunisia', gp: 3, w: 0, d: 1, l: 2, gf: 1, ga: 6, pts: 1, eliminated: true },
  ],
  E: [
    { code: 'ESP', name: 'Spain', gp: 3, w: 2, d: 1, l: 0, gf: 8, ga: 2, pts: 7 },
    { code: 'JPN', name: 'Japan', gp: 3, w: 2, d: 0, l: 1, gf: 5, ga: 4, pts: 6 },
    { code: 'GER', name: 'Germany', gp: 3, w: 1, d: 1, l: 1, gf: 6, ga: 5, pts: 4, eliminated: true },
    { code: 'CRC', name: 'Costa Rica', gp: 3, w: 0, d: 0, l: 3, gf: 1, ga: 9, pts: 0, eliminated: true },
  ],
  F: [
    { code: 'BRA', name: 'Brazil', gp: 3, w: 2, d: 1, l: 0, gf: 7, ga: 2, pts: 7 },
    { code: 'CHE', name: 'Switzerland', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 3, pts: 4 },
    { code: 'SRB', name: 'Serbia', gp: 3, w: 1, d: 0, l: 2, gf: 5, ga: 8, pts: 3, eliminated: true },
    { code: 'CMR', name: 'Cameroon', gp: 3, w: 0, d: 0, l: 3, gf: 2, ga: 6, pts: 0, eliminated: true },
  ],
  G: [
    { code: 'POR', name: 'Portugal', gp: 3, w: 3, d: 0, l: 0, gf: 7, ga: 1, pts: 9 },
    { code: 'KOR', name: 'South Korea', gp: 3, w: 1, d: 1, l: 1, gf: 4, ga: 4, pts: 4 },
    { code: 'URU', name: 'Uruguay', gp: 3, w: 1, d: 1, l: 1, gf: 2, ga: 3, pts: 4, eliminated: true },
    { code: 'GHA', name: 'Ghana', gp: 3, w: 0, d: 0, l: 3, gf: 3, ga: 8, pts: 0, eliminated: true },
  ],
  H: [
    { code: 'MAR', name: 'Morocco', gp: 3, w: 2, d: 1, l: 0, gf: 5, ga: 2, pts: 7 },
    { code: 'CRO', name: 'Croatia', gp: 3, w: 1, d: 2, l: 0, gf: 4, ga: 3, pts: 5 },
    { code: 'BEL', name: 'Belgium', gp: 3, w: 1, d: 1, l: 1, gf: 3, ga: 4, pts: 4, eliminated: true },
    { code: 'CAN', name: 'Canada', gp: 3, w: 0, d: 0, l: 3, gf: 1, ga: 4, pts: 0, eliminated: true },
  ],
};

export default function StandingsScreen() {
  const [activeGroup, setActiveGroup] = useState('A');
  const teams = DATA[activeGroup] ?? DATA['A'];

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* ATMOSPHERE */}
      <View style={s.atmosphere}>
        <Image 
          source={require('../../../assets/images/app/header_bg.png')} 
          style={s.atmosphereImg}
        />
        <LinearGradient
          colors={['rgba(5, 11, 24, 0.4)', Colors.navyDeep]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <SafeAreaView style={s.safe} edges={['top']}>
        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={s.headerTitle}>Tournament</Text>
            <Text style={s.headerSub}>FIFA WORLD CUP 2026™ STANDINGS</Text>
          </View>
          <View style={s.pill}>
            <Text style={s.pillText}>LIVE STANDINGS</Text>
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
            >
              <Text style={[s.groupBtnText, activeGroup === g && s.groupBtnTextA]}>
                Group {g}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={s.content}>
            
            <SectionHeader icon="list" title={`GROUP ${activeGroup} STANDINGS`} />

            {/* Table Header */}
            <View style={s.colHeader}>
              <Text style={[s.col, { width: 28 }]}>#</Text>
              <Text style={[s.col, { flex: 1, paddingLeft: 8 }]}>TEAM</Text>
              <View style={s.statCols}>
                {['GP', 'W', 'D', 'L', 'GD', 'PTS'].map((c) => (
                  <Text key={c} style={[s.col, { width: 32, textAlign: 'center' }]}>{c}</Text>
                ))}
              </View>
            </View>

            {/* Rows */}
            <View style={s.tableCard}>
              {teams.map((team, idx) => (
                <StandingsRow 
                  key={team.code}
                  rank={idx + 1}
                  {...team}
                  qualify={idx < 2}
                />
              ))}
            </View>

            {/* Top Scorers */}
            <View style={{ marginTop: 24 }}>
              <SectionHeader icon="football" title="TOP SCORERS" />
              <View style={s.tableCard}>
                {[
                  { code: 'FRA', name: 'Kylian Mbappé', goals: 7, assists: 3 },
                  { code: 'ARG', name: 'Lionel Messi', goals: 6, assists: 5 },
                  { code: 'BRA', name: 'Neymar Jr.', goals: 5, assists: 2 },
                ].map((p, i) => (
                  <ScorerRow key={p.name} rank={i + 1} {...p} />
                ))}
              </View>
            </View>

          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.navyDeep },
  safe: { flex: 1 },
  atmosphere: { ...StyleSheet.absoluteFillObject },
  atmosphereImg: { width: '100%', height: '100%', opacity: 0.25 },

  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 
  },
  headerTitle: { color: Colors.white, fontSize: 26, fontFamily: 'Raleway_900Black' },
  headerSub: { color: Colors.brand, fontSize: 10, fontFamily: 'Raleway_700Bold', letterSpacing: 1, marginTop: 2 },
  pill: { backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  pillText: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_800ExtraBold' },

  groupScroll: { paddingHorizontal: 16, paddingBottom: 16, gap: 10 },
  groupBtn: { 
    paddingHorizontal: 18, paddingVertical: 10, borderRadius: 14, 
    backgroundColor: Colors.cardBg, borderWidth: 1, borderColor: Colors.border 
  },
  groupBtnActive: { backgroundColor: Colors.brand, borderColor: Colors.brand },
  groupBtnText: { color: Colors.textSecondary, fontSize: 12, fontFamily: 'Raleway_700Bold' },
  groupBtnTextA: { color: Colors.white },

  content: { paddingHorizontal: 16 },
  colHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  col: { color: Colors.textMuted, fontSize: 9, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1 },
  statCols: { flexDirection: 'row', alignItems: 'center' },

  tableCard: { backgroundColor: Colors.cardBg, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
});
