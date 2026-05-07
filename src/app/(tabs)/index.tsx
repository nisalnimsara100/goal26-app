import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Animated, Dimensions, ImageBackground, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import LiveBadge from '../../components/LiveBadge';
import TeamBadge from '../../components/TeamBadge';

const { width } = Dimensions.get('window');

const IMG = {
  stadium: require('../../../assets/images/app/stadium_metlife.png'),
  trophy:  require('../../../assets/images/app/wc_trophy.png'),
  mbappe:  require('../../../assets/images/app/news_mbappe.png'),
  messi:   require('../../../assets/images/app/news_messi.png'),
};

const UPCOMING = [
  { home: 'FRA', away: 'GER', date: 'Jun 16', time: '19:00', comp: 'GROUP D', isNext: true },
  { home: 'ARG', away: 'POL', date: 'Jun 17', time: '16:00', comp: 'GROUP C', isNext: false },
  { home: 'ENG', away: 'IRA', date: 'Jun 17', time: '22:00', comp: 'GROUP B', isNext: false },
  { home: 'ESP', away: 'CRC', date: 'Jun 18', time: '14:00', comp: 'GROUP E', isNext: false },
];

const CALENDAR = [
  { day: 'SUN', date: '14', team: null },
  { day: 'MON', date: '15', team: 'BRA' },
  { day: 'TUE', date: '16', team: 'FRA', isActive: true },
  { day: 'WED', date: '17', team: 'ARG' },
  { day: 'THU', date: '18', team: null },
  { day: 'FRI', date: '19', team: 'GER' },
  { day: 'SAT', date: '20', team: null },
];

const TODAY = [
  { home: 'BRA', away: 'SRB', time: '14:00', venue: 'SoFi Stadium', comp: 'GROUP G', status: 'FT', score: '2-0' },
  { home: 'POR', away: 'GHA', time: '17:00', venue: "Levi's Stadium", comp: 'GROUP H', status: 'FT', score: '3-2' },
  { home: 'URU', away: 'KOR', time: '20:00', venue: 'AT&T Stadium', comp: 'GROUP H', status: 'SOON', score: null },
];

const NEWS = [
  { id: '1', headline: 'Mbappé nets brace as France dismantle Germany 3–1 in Group D thriller', time: '12m ago', img: 'mbappe' as const, category: 'GROUP D' },
  { id: '2', headline: 'Messi confirms this will be his final World Cup — "I give everything for this"', time: '1h ago', img: 'messi' as const, category: 'GROUP C' },
];

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <SafeAreaView style={s.safe} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── HEADER ── */}
          <Animated.View style={[s.header, { opacity: fadeAnim }]}>
            <View>
              <View style={s.greetRow}>
                <Text style={s.greeting}>Good Evening</Text>
                <MaterialCommunityIcons name="white-balance-sunny" size={22} color={Colors.amber} style={{ marginLeft: 6 }} />
              </View>
              <View style={s.subGreetRow}>
                <MaterialCommunityIcons name="trophy-outline" size={12} color={Colors.brand} />
                <Text style={s.subGreet}>FIFA World Cup 2026™</Text>
              </View>
            </View>
            <TouchableOpacity style={s.notifBtn}>
              <Ionicons name="notifications-outline" size={22} color={Colors.textPrimary} />
              <View style={s.notifDot} />
            </TouchableOpacity>
          </Animated.View>

          {/* ── LIVE HERO CARD ── */}
          <View style={s.heroOuter}>
            <ImageBackground source={IMG.stadium} style={s.heroBg} imageStyle={{ borderRadius: 24, opacity: 0.3 }}>
              <View style={s.heroTopBar} />

              <View style={s.heroTopRow}>
                <View style={s.competitionTag}>
                  <MaterialCommunityIcons name="shield-star" size={11} color={Colors.brand} />
                  <Text style={s.compText}>GROUP F · WC 2026</Text>
                </View>
                <LiveBadge time="47'" />
              </View>

              <View style={s.scoreRow}>
                {/* Home */}
                <View style={s.teamCol}>
                  <View style={s.teamBadgeGlow}>
                    <TeamBadge code="BRA" size="lg" />
                  </View>
                  <Text style={s.teamLabel}>BRAZIL</Text>
                </View>

                {/* Score */}
                <View style={s.scoreMid}>
                  <Text style={s.scoreNum}>2</Text>
                  <View style={s.scoreSepBox}>
                    <Text style={s.scoreSepText}>:</Text>
                  </View>
                  <Text style={s.scoreNum}>1</Text>
                </View>

                {/* Away */}
                <View style={s.teamCol}>
                  <View style={s.teamBadgeGlow}>
                    <TeamBadge code="ESP" size="lg" />
                  </View>
                  <Text style={s.teamLabel}>SPAIN</Text>
                </View>
              </View>

              <View style={s.heroFooter}>
                <View style={s.venueRow}>
                  <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
                  <Text style={s.venueText}>MetLife Stadium, New York</Text>
                </View>
                <TouchableOpacity style={s.watchBtn}>
                  <Ionicons name="play-circle" size={14} color={Colors.white} />
                  <Text style={s.watchText}>Watch Live</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>

          {/* ── MATCH CALENDAR ── */}
          <View style={s.section}>
            <View style={s.sectionHead}>
              <View style={s.sectionHeadLeft}>
                <Ionicons name="calendar" size={14} color={Colors.brand} />
                <Text style={s.sectionLabel}>MATCH WEEK</Text>
              </View>
              <Text style={s.sectionSub}>JUNE 2026</Text>
            </View>
            <View style={s.calendar}>
              {CALENDAR.map((d) => (
                <TouchableOpacity
                  key={d.date}
                  style={[s.calDay, d.isActive && s.calDayActive]}
                  activeOpacity={0.8}
                >
                  <Text style={[s.calDayLabel, d.isActive && s.calDayLabelA]}>{d.day}</Text>
                  {d.team ? (
                    <TeamBadge code={d.team} size="sm" />
                  ) : (
                    <Text style={[s.calDate, d.isActive && s.calDateA]}>{d.date}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── UPCOMING ── */}
          <View style={s.section}>
            <View style={s.sectionHead}>
              <View style={s.sectionHeadLeft}>
                <Ionicons name="time" size={14} color={Colors.brand} />
                <Text style={s.sectionLabel}>UPCOMING</Text>
              </View>
              <TouchableOpacity><Text style={s.seeAll}>See all →</Text></TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
              {UPCOMING.map((m, i) => (
                <TouchableOpacity key={i} style={[s.upCard, m.isNext && s.upCardActive]} activeOpacity={0.85}>
                  {m.isNext && <View style={s.upNextStrip} />}
                  <View style={s.upHeader}>
                    <MaterialCommunityIcons name="shield-outline" size={10} color={Colors.textSecondary} />
                    <Text style={s.upComp}>{m.comp}</Text>
                    {m.isNext && <View style={s.nextPill}><Text style={s.nextPillText}>NEXT</Text></View>}
                  </View>
                  <View style={s.upTeams}>
                    <View style={s.upTeam}>
                      <TeamBadge code={m.home} size="md" />
                      <Text style={s.upAbbr}>{m.home}</Text>
                    </View>
                    <View style={s.upVsBox}>
                      <Text style={s.upVs}>VS</Text>
                    </View>
                    <View style={s.upTeam}>
                      <TeamBadge code={m.away} size="md" />
                      <Text style={s.upAbbr}>{m.away}</Text>
                    </View>
                  </View>
                  <View style={s.upFooter}>
                    <View style={s.upDateRow}>
                      <Ionicons name="calendar-outline" size={10} color={Colors.textSecondary} />
                      <Text style={s.upDate}>{m.date}</Text>
                    </View>
                    <Text style={[s.upTime, m.isNext && { color: Colors.brand }]}>{m.time}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* ── TODAY'S SCHEDULE ── */}
          <View style={s.section}>
            <View style={s.sectionHead}>
              <View style={s.sectionHeadLeft}>
                <Ionicons name="today" size={14} color={Colors.brand} />
                <Text style={s.sectionLabel}>TODAY'S SCHEDULE</Text>
              </View>
            </View>
            {TODAY.map((m, i) => (
              <TouchableOpacity key={i} style={s.scheduleCard} activeOpacity={0.85}>
                <View style={s.scheduleTime}>
                  <Text style={s.scheduleTimeText}>{m.time}</Text>
                  <View style={[s.statusPill,
                    m.status === 'SOON' ? { backgroundColor: Colors.amber + '22', borderColor: Colors.amber + '44' }
                    : { backgroundColor: Colors.border, borderColor: Colors.border }
                  ]}>
                    <Text style={[s.statusText, m.status === 'SOON' ? { color: Colors.amber } : { color: Colors.textMuted }]}>
                      {m.status}
                    </Text>
                  </View>
                </View>

                <View style={s.scheduleDivider} />

                <View style={s.scheduleTeams}>
                  <TeamBadge code={m.home} size="sm" />
                  <View style={s.scheduleVsBlock}>
                    <Text style={s.scheduleMatchup}>{m.home} vs {m.away}</Text>
                    <View style={s.scheduleVenueLine}>
                      <Ionicons name="location-outline" size={10} color={Colors.textSecondary} />
                      <Text style={s.scheduleVenue}>{m.venue}</Text>
                    </View>
                  </View>
                  <TeamBadge code={m.away} size="sm" />
                </View>

                {m.score ? (
                  <View style={s.scoreChip}>
                    <Text style={s.scoreChipText}>{m.score}</Text>
                  </View>
                ) : (
                  <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* ── NEWS CARDS ── */}
          <View style={s.section}>
            <View style={s.sectionHead}>
              <View style={s.sectionHeadLeft}>
                <Ionicons name="newspaper" size={14} color={Colors.brand} />
                <Text style={s.sectionLabel}>TOP STORIES</Text>
              </View>
              <TouchableOpacity><Text style={s.seeAll}>All news →</Text></TouchableOpacity>
            </View>

            {NEWS.map((n) => (
              <TouchableOpacity key={n.id} style={s.newsCard} activeOpacity={0.88}>
                <ImageBackground source={IMG[n.img]} style={s.newsBg} imageStyle={{ borderRadius: 20 }}>
                  <View style={s.newsGradient} />
                  <View style={s.newsContent}>
                    <View style={s.newsCatBadge}>
                      <MaterialCommunityIcons name="shield-star" size={9} color={Colors.white} />
                      <Text style={s.newsCatText}>{n.category}</Text>
                    </View>
                    <Text style={s.newsHeadline}>{n.headline}</Text>
                    <View style={s.newsMeta}>
                      <Ionicons name="time-outline" size={11} color="rgba(255,255,255,0.6)" />
                      <Text style={s.newsTime}>{n.time}</Text>
                      <View style={s.readMoreBtn}>
                        <Text style={s.readMoreText}>Read</Text>
                        <Ionicons name="arrow-forward" size={10} color={Colors.brand} />
                      </View>
                    </View>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── STATS BANNER ── */}
          <View style={s.section}>
            <View style={s.statsBanner}>
              <Image source={IMG.trophy} style={s.trophyImg} />
              <View style={s.statsRight}>
                <View style={s.statsHeaderRow}>
                  <MaterialCommunityIcons name="trophy" size={14} color={Colors.amber} />
                  <Text style={s.statsTitle}>WC 2026 Overview</Text>
                </View>
                <View style={s.statsGrid}>
                  {[
                    { icon: 'football-outline', label: 'Matches', value: '48', color: Colors.brand },
                    { icon: 'flash-outline', label: 'Goals', value: '127', color: Colors.teal },
                    { icon: 'flag-outline', label: 'Teams', value: '32', color: Colors.amber },
                    { icon: 'star-outline', label: 'Days', value: '32', color: Colors.red },
                  ].map((stat) => (
                    <View key={stat.label} style={s.statItem}>
                      <Ionicons name={stat.icon as any} size={14} color={stat.color} />
                      <Text style={[s.statVal, { color: stat.color }]}>{stat.value}</Text>
                      <Text style={s.statLab}>{stat.label}</Text>
                    </View>
                  ))}
                </View>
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

  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20,
  },
  greetRow: { flexDirection: 'row', alignItems: 'center' },
  greeting: { color: Colors.textPrimary, fontSize: 22, fontFamily: 'Raleway_900Black', letterSpacing: -0.3 },
  subGreetRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 },
  subGreet: { color: Colors.brandLight, fontSize: 12, fontFamily: 'Raleway_700Bold', letterSpacing: 0.5 },
  notifBtn: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.cardBg,
    borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute', top: 8, right: 8, width: 8, height: 8,
    borderRadius: 4, backgroundColor: Colors.red, borderWidth: 1.5, borderColor: Colors.navyDeep,
  },

  heroOuter: { 
    marginHorizontal: 16, 
    marginBottom: 24, 
    borderRadius: 24, 
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heroBg: { backgroundColor: Colors.navyDeep },
  heroTopBar: {
    height: 3, backgroundColor: Colors.brand,
    shadowColor: Colors.brand, shadowOpacity: 1, shadowRadius: 10, shadowOffset: { width: 0, height: 0 },
  },
  heroTopRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 14, paddingBottom: 4,
  },
  competitionTag: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(59, 130, 246, 0.15)', paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 8, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  compText: { color: Colors.brandLight, fontSize: 10, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },

  scoreRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  teamCol: { flex: 1, alignItems: 'center', gap: 10 },
  teamBadgeGlow: {
    shadowColor: Colors.brand, shadowOpacity: 0.6, shadowRadius: 20, shadowOffset: { width: 0, height: 0 },
  },
  teamLabel: { color: Colors.white, fontSize: 11, fontFamily: 'Raleway_900Black', letterSpacing: 1.5 },
  scoreMid: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  scoreNum: { color: Colors.white, fontSize: 54, fontFamily: 'Raleway_900Black', fontVariant: ['tabular-nums'], letterSpacing: -2 },
  scoreSepBox: { backgroundColor: Colors.border, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  scoreSepText: { color: Colors.textMuted, fontSize: 20, fontWeight: '300' },

  heroFooter: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingBottom: 16, paddingTop: 12,
    borderTopWidth: 1, borderTopColor: Colors.border,
  },
  venueRow: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1 },
  venueText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_500Medium' },
  watchBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: Colors.brand, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 50,
    shadowColor: Colors.brand, shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
  },
  watchText: { color: Colors.white, fontSize: 11, fontFamily: 'Raleway_800ExtraBold' },

  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionHeadLeft: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sectionLabel: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 1.5, textTransform: 'uppercase' },
  sectionSub: { color: Colors.textMuted, fontSize: 10, fontFamily: 'Raleway_600SemiBold', letterSpacing: 1 },
  seeAll: { color: Colors.brandLight, fontSize: 12, fontFamily: 'Raleway_700Bold' },

  calendar: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: Colors.cardBg, borderRadius: 18, padding: 6, borderWidth: 1, borderColor: Colors.border,
  },
  calDay: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, gap: 4 },
  calDayActive: { 
    backgroundColor: Colors.brand,
    shadowColor: Colors.brand, shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 2 },
  },
  calDayLabel: { color: Colors.textSecondary, fontSize: 9, fontFamily: 'Raleway_600SemiBold', letterSpacing: 0.5 },
  calDayLabelA: { color: Colors.white },
  calDate: { color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_700Bold' },
  calDateA: { color: Colors.white },

  hScroll: { gap: 10, paddingRight: 4 },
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

  scheduleCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg,
    borderRadius: 16, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: Colors.border, gap: 10,
  },
  scheduleTime: { alignItems: 'center', gap: 4, width: 46 },
  scheduleTimeText: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_800ExtraBold' },
  statusPill: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 50, borderWidth: 1 },
  statusText: { fontSize: 8, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
  scheduleDivider: { width: 1, height: 36, backgroundColor: Colors.border },
  scheduleTeams: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  scheduleVsBlock: { flex: 1 },
  scheduleMatchup: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_700Bold', marginBottom: 2 },
  scheduleVenueLine: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  scheduleVenue: { color: Colors.textSecondary, fontSize: 10 },
  scoreChip: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)', paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  scoreChipText: { color: Colors.brandLight, fontSize: 13, fontFamily: 'Raleway_900Black' },

  newsCard: { borderRadius: 20, overflow: 'hidden', marginBottom: 12, height: 190 },
  newsBg: { flex: 1, justifyContent: 'flex-end' },
  newsGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 20,
  },
  newsContent: {
    padding: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
  },
  newsCatBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start',
    backgroundColor: Colors.brand, paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, marginBottom: 7,
  },
  newsCatText: { color: Colors.white, fontSize: 9, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1 },
  newsHeadline: { color: Colors.white, fontSize: 14, fontFamily: 'Raleway_800ExtraBold', lineHeight: 20, marginBottom: 8 },
  newsMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  newsTime: { color: 'rgba(255,255,255,0.6)', fontSize: 11, flex: 1 },
  readMoreBtn: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  readMoreText: { color: Colors.brandLight, fontSize: 11, fontFamily: 'Raleway_700Bold' },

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
