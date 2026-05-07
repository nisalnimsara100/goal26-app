import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Animated, Dimensions, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import TeamBadge from '../../components/TeamBadge';
import SectionHeader from '../../components/SectionHeader';
import LiveHeroCard from '../../components/LiveHeroCard';
import UpcomingMatchCard from '../../components/UpcomingMatchCard';
import ScheduleCard from '../../components/ScheduleCard';
import NewsCard from '../../components/NewsCard';
import StatsBanner from '../../components/StatsBanner';

const { width } = Dimensions.get('window');

const IMG = {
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
  { id: '1', headline: 'Mbappé nets brace as France dismantle Germany 3–1 in Group D thriller', time: '12m ago', img: IMG.mbappe, category: 'GROUP D' },
  { id: '2', headline: 'Messi confirms this will be his final World Cup — "I give everything for this"', time: '1h ago', img: IMG.messi, category: 'GROUP C' },
];

const STATS = [
  { icon: 'football-outline' as const, label: 'Matches', value: '48', color: Colors.brand },
  { icon: 'flash-outline' as const, label: 'Goals', value: '127', color: Colors.teal },
  { icon: 'flag-outline' as const, label: 'Teams', value: '32', color: Colors.amber },
  { icon: 'star-outline' as const, label: 'Days', value: '32', color: Colors.red },
];

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* ── FULL-SCREEN CREATIVE ATMOSPHERE ── */}
      <View style={s.creativeBgContainer}>
        <Image 
          source={require('../../../assets/images/app/header_bg.png')} 
          style={s.creativeBgImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(5, 11, 24, 0.4)', Colors.navyDeep]}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.1)', 'transparent']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </View>

      <SafeAreaView style={s.safe} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── HEADER ── */}
          <Animated.View style={[s.header, { opacity: fadeAnim }]}>
            <View style={s.headerLeft}>
              <View style={s.profileWrap}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1287&auto=format&fit=crop' }} 
                  style={s.profileImg} 
                />
              </View>
              <View style={s.headerTextWrap}>
                <Text style={s.headerName}>Mark Lozano</Text>
                <View style={s.subGreetRow}>
                  <MaterialCommunityIcons name="trophy-outline" size={10} color={Colors.brand} />
                  <Text style={s.subGreet}>FIFA World Cup 2026™</Text>
                </View>
              </View>
            </View>
            
            <View style={s.headerActions}>
              <TouchableOpacity style={s.actionBtn}>
                <Ionicons name="notifications-outline" size={20} color={Colors.white} />
                <View style={s.notifDot} />
              </TouchableOpacity>
              <TouchableOpacity style={s.actionBtn}>
                <Ionicons name="search-outline" size={20} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* ── LIVE HERO CARD ── */}
          <LiveHeroCard 
            homeCode="BRA"
            awayCode="ESP"
            homeName="BRAZIL"
            awayName="SPAIN"
            homeScore={2}
            awayScore={1}
            minute="47'"
            stadium="MetLife Stadium, New York"
            competition="GROUP F · WC 2026"
          />

          {/* ── MATCH CALENDAR ── */}
          <View style={s.section}>
            <SectionHeader icon="calendar" title="MATCH WEEK" subtitle="JUNE 2026" />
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
            <SectionHeader icon="time" title="UPCOMING" onSeeAll={() => {}} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
              {UPCOMING.map((m, i) => (
                <UpcomingMatchCard key={i} {...m} />
              ))}
            </ScrollView>
          </View>

          {/* ── TODAY'S SCHEDULE ── */}
          <View style={s.section}>
            <SectionHeader icon="today" title="TODAY'S SCHEDULE" />
            {TODAY.map((m, i) => (
              <ScheduleCard key={i} {...m} />
            ))}
          </View>

          {/* ── NEWS CARDS ── */}
          <View style={s.section}>
            <SectionHeader icon="newspaper" title="TOP STORIES" onSeeAll={() => {}} seeAllText="All news →" />
            {NEWS.map((n) => (
              <NewsCard key={n.id} headline={n.headline} time={n.time} category={n.category} image={n.img} />
            ))}
          </View>

          {/* ── STATS BANNER ── */}
          <View style={s.section}>
            <StatsBanner trophyImg={IMG.trophy} title="WC 2026 Overview" stats={STATS} />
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
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24,
    zIndex: 10,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  profileWrap: {
    width: 46, height: 46, borderRadius: 23, 
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)',
    padding: 2,
  },
  profileImg: { flex: 1, borderRadius: 20 },
  headerTextWrap: { gap: 2 },
  headerName: { 
    color: Colors.white, 
    fontSize: 18, 
    fontFamily: 'Raleway_700Bold',
  },
  subGreetRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  subGreet: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontFamily: 'Raleway_600SemiBold', letterSpacing: 0.2 },
  
  headerActions: { flexDirection: 'row', gap: 10 },
  actionBtn: {
    width: 42, height: 42, borderRadius: 21, 
    backgroundColor: 'rgba(255,255,255,0.12)', 
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  notifDot: {
    position: 'absolute', top: 11, right: 11, width: 7, height: 7,
    borderRadius: 3.5, backgroundColor: Colors.red, borderWidth: 1.5, borderColor: Colors.navyDeep,
  },

  creativeBgContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  creativeBgImage: { width: '100%', height: '100%', opacity: 0.4 },

  section: { paddingHorizontal: 16, marginBottom: 24 },
  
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
});
