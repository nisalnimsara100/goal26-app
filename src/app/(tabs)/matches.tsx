import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Dimensions, ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import LiveBadge from '../../components/LiveBadge';
import TeamBadge from '../../components/TeamBadge';
import MatchEventRow from '../../components/MatchEventRow';
import StatBar from '../../components/StatBar';
import PitchView from '../../components/PitchView';
import H2HRow from '../../components/H2HRow';

const { width } = Dimensions.get('window');

const IMG_STADIUM = require('../../../assets/images/app/stadium_metlife.png');

const TABS = ['Summary', 'Stats', 'Lineups', 'H2H'];

const MATCH = {
  home: { name: 'USA', code: 'USA', score: 1 },
  away: { name: 'Germany', code: 'GER', score: 2 },
  minute: "88'", stadium: 'SoFi Stadium · Los Angeles', comp: 'FIFA World Cup 2026 — Group A', date: 'June 12, 2026',
};

const STATS_DATA = [
  { label: 'Possession', home: 42, away: 58, unit: '%' },
  { label: 'Shots', home: 9, away: 16, unit: '' },
  { label: 'On Target', home: 4, away: 9, unit: '' },
  { label: 'Passes', home: 382, away: 514, unit: '' },
  { label: 'Accuracy', home: 82, away: 89, unit: '%' },
  { label: 'Corners', home: 3, away: 7, unit: '' },
  { label: 'Fouls', home: 14, away: 10, unit: '' },
];

const LINEUP_HOME = [
  { name: 'Turner', pos: 'GK', x: 0.5, y: 0.92 },
  { name: 'Dest', pos: 'RB', x: 0.15, y: 0.78 }, { name: 'Richards', pos: 'CB', x: 0.38, y: 0.78 },
  { name: 'Robinson', pos: 'CB', x: 0.62, y: 0.78 }, { name: 'Scally', pos: 'LB', x: 0.85, y: 0.78 },
  { name: 'Adams', pos: 'DM', x: 0.5, y: 0.62 },
  { name: 'Musah', pos: 'CM', x: 0.28, y: 0.52 }, { name: 'McKennie', pos: 'CM', x: 0.72, y: 0.52 },
  { name: 'Pulisic', pos: 'LW', x: 0.15, y: 0.38 }, { name: 'Balogun', pos: 'ST', x: 0.5, y: 0.34 }, { name: 'Weah', pos: 'RW', x: 0.85, y: 0.38 },
];

const LINEUP_AWAY = [
  { name: 'Ter Stegen', pos: 'GK', x: 0.5, y: 0.08 },
  { name: 'Kimmich', pos: 'RB', x: 0.15, y: 0.22 }, { name: 'Rüdiger', pos: 'CB', x: 0.38, y: 0.22 },
  { name: 'Tah', pos: 'CB', x: 0.62, y: 0.22 }, { name: 'Mittelstädt', pos: 'LB', x: 0.85, y: 0.22 },
  { name: 'Kroos', pos: 'DM', x: 0.35, y: 0.36 }, { name: 'Andrich', pos: 'CM', x: 0.65, y: 0.36 },
  { name: 'Musiala', pos: 'AM', x: 0.5, y: 0.44 },
  { name: 'Sané', pos: 'LW', x: 0.15, y: 0.58 }, { name: 'Füllkrug', pos: 'ST', x: 0.5, y: 0.62 }, { name: 'Wirtz', pos: 'RW', x: 0.85, y: 0.58 },
];

const TIMELINE = [
  { min: 14, team: 'away', player: 'Füllkrug', type: 'goal', iconName: 'football', color: Colors.teal },
  { min: 31, team: 'home', player: 'Pulisic', type: 'goal', iconName: 'football', color: Colors.teal },
  { min: 44, team: 'away', player: 'Rüdiger', type: 'yellow', iconName: 'card', color: Colors.amber },
  { min: 62, team: 'away', player: 'Wirtz', type: 'goal', iconName: 'football', color: Colors.teal },
  { min: 75, team: 'home', player: 'Reyna ↔ Musah', type: 'sub', iconName: 'swap-horizontal', color: Colors.brand },
  { min: 82, team: 'home', player: 'McKennie', type: 'yellow', iconName: 'card', color: Colors.amber },
];

const H2H_DATA = [
  { year: '2023', winner: 'away', score: '1-3' },
  { year: '2015', winner: 'home', score: '2-1' },
  { year: '2014', winner: 'away', score: '0-1' },
  { year: '2013', winner: 'home', score: '4-3' },
  { year: '2002', winner: 'away', score: '0-1' },
];

export default function MatchesScreen() {
  const [tab, setTab] = useState('Summary');

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <SafeAreaView style={s.safe} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── HERO ── */}
          <ImageBackground source={IMG_STADIUM} style={s.heroBg} imageStyle={{ opacity: 0.28 }}>
            <View style={s.heroInner}>
              {/* Nav bar */}
              <View style={s.heroNav}>
                <View style={s.compPill}>
                  <MaterialCommunityIcons name="shield-star" size={12} color={Colors.brand} />
                  <Text style={s.compText}>GROUP F · WC 2026</Text>
                </View>
                <LiveBadge time={MATCH.minute} />
              </View>

              {/* Teams + Score */}
              <View style={s.teamsRow}>
                <View style={s.teamSide}>
                  <View style={s.badgeGlow}>
                    <TeamBadge code={MATCH.home.code} size="lg" />
                  </View>
                  <Text style={s.teamName}>{MATCH.home.name}</Text>
                  <Text style={s.teamCode}>{MATCH.home.code}</Text>
                </View>

                <View style={s.scoreCenter}>
                  <Text style={s.scoreText}>{MATCH.home.score}</Text>
                  <View style={s.colonBox}><Text style={s.colon}>:</Text></View>
                  <Text style={s.scoreText}>{MATCH.away.score}</Text>
                </View>

                <View style={s.teamSide}>
                  <View style={s.badgeGlow}>
                    <TeamBadge code={MATCH.away.code} size="lg" />
                  </View>
                  <Text style={s.teamName}>{MATCH.away.name}</Text>
                  <Text style={s.teamCode}>{MATCH.away.code}</Text>
                </View>
              </View>

              {/* Venue info */}
              <View style={s.venueBar}>
                <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
                <Text style={s.venueText}>{MATCH.stadium}</Text>
                <Text style={s.dot}>·</Text>
                <Ionicons name="calendar-outline" size={12} color={Colors.textSecondary} />
                <Text style={s.venueText}>{MATCH.date}</Text>
              </View>
            </View>
          </ImageBackground>

          {/* ── TAB BAR ── */}
          <View style={s.tabBar}>
            {TABS.map((t) => (
              <TouchableOpacity key={t} style={[s.tab, tab === t && s.tabActive]} onPress={() => setTab(t)}>
                <Text style={[s.tabText, tab === t && s.tabTextA]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={s.content}>

            {/* ── SUMMARY ── */}
            {tab === 'Summary' && (
              <>
                <Text style={s.secLabel}>MATCH EVENTS</Text>
                {TIMELINE.map((ev, i) => (
                  <MatchEventRow 
                    key={i} 
                    {...ev} 
                    teamCode={ev.team === 'home' ? MATCH.home.code : MATCH.away.code} 
                  />
                ))}

                {/* Quick team stats */}
                <Text style={[s.secLabel, { marginTop: 16 }]}>QUICK SUMMARY</Text>
                <View style={s.quickRow}>
                  {[
                    { icon: 'football-outline', label: 'Goals', home: 2, away: 1, color: Colors.teal },
                    { icon: 'card-outline', label: 'Yellow', home: 0, away: 2, color: Colors.amber },
                    { icon: 'swap-horizontal-outline', label: 'Subs', home: 1, away: 0, color: Colors.brand },
                  ].map((q) => (
                    <View key={q.label} style={s.quickCard}>
                      <Ionicons name={q.icon as any} size={18} color={q.color} />
                      <Text style={s.quickLabel}>{q.label}</Text>
                      <View style={s.quickScoreRow}>
                        <Text style={[s.quickVal, { color: Colors.teal }]}>{q.home}</Text>
                        <Text style={s.quickDash}>-</Text>
                        <Text style={[s.quickVal, { color: Colors.amber }]}>{q.away}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* ── STATS ── */}
            {tab === 'Stats' && (
              <>
                <View style={s.statsHeader}>
                  <View style={s.statsTeam}>
                    <TeamBadge code={MATCH.home.code} size="sm" />
                    <Text style={s.statsTeamName}>{MATCH.home.name}</Text>
                  </View>
                  <Text style={s.statsVs}>STATS</Text>
                  <View style={[s.statsTeam, { flexDirection: 'row-reverse' }]}>
                    <TeamBadge code={MATCH.away.code} size="sm" />
                    <Text style={s.statsTeamName}>{MATCH.away.name}</Text>
                  </View>
                </View>

                {STATS_DATA.map((st) => (
                  <StatBar key={st.label} {...st} />
                ))}
              </>
            )}

            {/* ── LINEUPS ── */}
            {tab === 'Lineups' && (
              <>
                <Text style={s.secLabel}>STARTING LINEUPS</Text>
                <PitchView homeLineup={LINEUP_HOME} awayLineup={LINEUP_AWAY} />

                <View style={s.legend}>
                  {[
                    { color: Colors.teal, name: MATCH.home.name, form: '4-1-2-1-2' },
                    { color: Colors.amber, name: MATCH.away.name, form: '4-3-3' },
                  ].map((l) => (
                    <View key={l.name} style={s.legendItem}>
                      <View style={[s.legendDot, { backgroundColor: l.color }]} />
                      <View>
                        <Text style={s.legendName}>{l.name}</Text>
                        <Text style={s.legendForm}>{l.form}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* ── H2H ── */}
            {tab === 'H2H' && (
              <>
                <Text style={s.secLabel}>HEAD TO HEAD — LAST 5</Text>
                <View style={s.h2hSummary}>
                  {[
                    { label: 'USA Wins', value: 1, color: Colors.teal },
                    { label: 'Draws', value: 1, color: Colors.amber },
                    { label: 'GER Wins', value: 3, color: Colors.red },
                  ].map((h) => (
                    <View key={h.label} style={[s.h2hPill, { borderColor: h.color + '44', backgroundColor: h.color + '14' }]}>
                      <Text style={[s.h2hPillVal, { color: h.color }]}>{h.value}</Text>
                      <Text style={s.h2hPillLabel}>{h.label}</Text>
                    </View>
                  ))}
                </View>

                {H2H_DATA.map((h, i) => (
                  <H2HRow 
                    key={i} 
                    {...h} 
                    homeCode={MATCH.home.code} 
                    awayCode={MATCH.away.code} 
                  />
                ))}
              </>
            )}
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

  heroBg: { height: 290, backgroundColor: Colors.navyDeep },
  heroInner: { flex: 1, backgroundColor: 'rgba(5, 11, 24, 0.4)', justifyContent: 'space-between', paddingBottom: 20 },
  heroNav: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 16,
  },
  compPill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(30, 41, 59, 0.7)', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 50, borderWidth: 1, borderColor: Colors.border,
  },
  compText: { color: Colors.brandLight, fontSize: 10, fontFamily: 'Raleway_700Bold', letterSpacing: 0.5 },

  teamsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 4 },
  teamSide: { alignItems: 'center', flex: 1, gap: 8 },
  badgeGlow: { shadowColor: Colors.brand, shadowOpacity: 0.6, shadowRadius: 20, shadowOffset: { width: 0, height: 0 } },
  teamName: { color: Colors.white, fontSize: 14, fontFamily: 'Raleway_900Black' },
  teamCode: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_700Bold', letterSpacing: 1 },

  scoreCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  scoreText: { color: Colors.white, fontSize: 58, fontFamily: 'Raleway_900Black', fontVariant: ['tabular-nums'], letterSpacing: -2 },
  colonBox: { backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 5, paddingVertical: 2, borderRadius: 8 },
  colon: { color: Colors.textMuted, fontSize: 28, fontFamily: 'Raleway_200ExtraLight' },

  venueBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 16 },
  venueText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_500Medium' },
  dot: { color: Colors.textMuted, fontSize: 12 },

  tabBar: {
    flexDirection: 'row', marginHorizontal: 16, marginVertical: 14,
    backgroundColor: Colors.cardBg, borderRadius: 14, padding: 4,
    borderWidth: 1, borderColor: Colors.border,
  },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 10, alignItems: 'center' },
  tabActive: { 
    backgroundColor: Colors.brand,
    shadowColor: Colors.brand, shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 2 },
  },
  tabText: { color: Colors.textSecondary, fontSize: 12, fontFamily: 'Raleway_600SemiBold' },
  tabTextA: { color: Colors.white, fontFamily: 'Raleway_800ExtraBold' },

  content: { paddingHorizontal: 16 },
  secLabel: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 },

  quickRow: { flexDirection: 'row', gap: 10 },
  quickCard: {
    flex: 1, backgroundColor: Colors.cardBg, borderRadius: 14, padding: 14,
    alignItems: 'center', gap: 6, borderWidth: 1, borderColor: Colors.border,
  },
  quickLabel: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_600SemiBold' },
  quickScoreRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  quickVal: { fontSize: 18, fontFamily: 'Raleway_900Black' },
  quickDash: { color: Colors.textMuted, fontSize: 14 },

  statsHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  statsTeam: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  statsTeamName: { color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_700Bold' },
  statsVs: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_700Bold', letterSpacing: 1 },

  legend: { flexDirection: 'row', justifyContent: 'center', gap: 24, paddingBottom: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendName: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_700Bold' },
  legendForm: { color: Colors.textSecondary, fontSize: 10 },

  h2hSummary: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  h2hPill: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, gap: 4, backgroundColor: Colors.cardBg },
  h2hPillVal: { fontSize: 22, fontFamily: 'Raleway_900Black' },
  h2hPillLabel: { color: Colors.textSecondary, fontSize: 9, fontFamily: 'Raleway_600SemiBold', textAlign: 'center' },
});
