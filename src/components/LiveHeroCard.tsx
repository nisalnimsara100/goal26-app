import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import LiveBadge from './LiveBadge';
import TeamBadge from './TeamBadge';

const { width } = Dimensions.get('window');

interface LiveHeroCardProps {
  homeCode: string;
  awayCode: string;
  homeName: string;
  awayName: string;
  homeScore: number;
  awayScore: number;
  minute: string;
  stadium: string;
  competition: string;
  onWatchLive?: () => void;
}

export default function LiveHeroCard({
  homeCode,
  awayCode,
  homeName,
  awayName,
  homeScore,
  awayScore,
  minute,
  stadium,
  competition,
  onWatchLive,
}: LiveHeroCardProps) {
  return (
    <View style={styles.outer}>
      <ImageBackground 
        source={require('../../../assets/images/app/stadium_metlife.png')} 
        style={styles.bg} 
        imageStyle={{ borderRadius: 24, opacity: 0.3 }}
      >
        <View style={styles.topBar} />

        <View style={styles.topRow}>
          <View style={styles.competitionTag}>
            <MaterialCommunityIcons name="shield-star" size={11} color={Colors.brand} />
            <Text style={styles.compText}>{competition}</Text>
          </View>
          <LiveBadge time={minute} />
        </View>

        <View style={styles.scoreRow}>
          {/* Home */}
          <View style={styles.teamCol}>
            <View style={styles.teamBadgeGlow}>
              <TeamBadge code={homeCode} size="lg" />
            </View>
            <Text style={styles.teamLabel}>{homeName.toUpperCase()}</Text>
          </View>

          {/* Score */}
          <View style={styles.scoreMid}>
            <Text style={styles.scoreNum}>{homeScore}</Text>
            <View style={styles.scoreSepBox}>
              <Text style={styles.scoreSepText}>:</Text>
            </View>
            <Text style={styles.scoreNum}>{awayScore}</Text>
          </View>

          {/* Away */}
          <View style={styles.teamCol}>
            <View style={styles.teamBadgeGlow}>
              <TeamBadge code={awayCode} size="lg" />
            </View>
            <Text style={styles.teamLabel}>{awayName.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.heroFooter}>
          <View style={styles.venueRow}>
            <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
            <Text style={styles.venueText}>{stadium}</Text>
          </View>
          <TouchableOpacity style={styles.watchBtn} onPress={onWatchLive}>
            <Ionicons name="play-circle" size={14} color={Colors.white} />
            <Text style={styles.watchText}>Watch Live</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { 
    marginHorizontal: 16, 
    marginBottom: 24, 
    borderRadius: 24, 
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bg: { backgroundColor: Colors.navyDeep },
  topBar: {
    height: 3, backgroundColor: Colors.brand,
    shadowColor: Colors.brand, shadowOpacity: 1, shadowRadius: 10, shadowOffset: { width: 0, height: 0 },
  },
  topRow: {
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
});
