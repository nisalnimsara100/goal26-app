import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import LiveBadge from './LiveBadge';

interface LiveMatchCardProps {
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  homeScore: number;
  awayScore: number;
  minute: string;
  stadium: string;
  competition: string;
  homeRecord?: string;
  awayRecord?: string;
}

export default function LiveMatchCard({
  homeTeam,
  awayTeam,
  homeFlag,
  awayFlag,
  homeScore,
  awayScore,
  minute,
  stadium,
  competition,
  homeRecord = '3W 1D',
  awayRecord = '2W 2D',
}: LiveMatchCardProps) {
  return (
    <View style={styles.card}>
      {/* Top border glow */}
      <View style={styles.topBorderGlow} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.competitionBadge}>
          <Text style={styles.competitionText}>⚽ {competition}</Text>
        </View>
        <LiveBadge time={minute} />
      </View>

      {/* Match core */}
      <View style={styles.matchRow}>
        {/* Home team */}
        <View style={styles.teamBlock}>
          <View style={styles.logoWrapper}>
            <View style={styles.logoGlow} />
            <View style={styles.logoCircle}>
              <Text style={styles.flagEmoji}>{homeFlag}</Text>
            </View>
          </View>
          <Text style={styles.teamName}>{homeTeam}</Text>
        </View>

        {/* Score */}
        <View style={styles.scoreBlock}>
          <Text style={styles.score}>
            {homeScore} — {awayScore}
          </Text>
          <Text style={styles.halfLabel}>2nd Half</Text>
        </View>

        {/* Away team */}
        <View style={styles.teamBlock}>
          <View style={styles.logoWrapper}>
            <View style={styles.logoGlow} />
            <View style={styles.logoCircle}>
              <Text style={styles.flagEmoji}>{awayFlag}</Text>
            </View>
          </View>
          <Text style={styles.teamName}>{awayTeam}</Text>
        </View>
      </View>

      {/* Bottom row */}
      <View style={styles.bottomRow}>
        <View style={styles.chip}>
          <Text style={styles.chipText}>{homeRecord}</Text>
        </View>
        <Text style={styles.stadium}>{stadium}</Text>
        <View style={styles.chip}>
          <Text style={styles.chipText}>{awayRecord}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 24,
    overflow: 'hidden',
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  topBorderGlow: {
    height: 2,
    backgroundColor: Colors.brand,
    shadowColor: Colors.brand,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  competitionBadge: {
    backgroundColor: Colors.brand + '22',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.brand + '44',
  },
  competitionText: {
    color: Colors.brand,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  teamBlock: {
    alignItems: 'center',
    flex: 1,
  },
  logoWrapper: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logoGlow: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.brand + '33',
    shadowColor: Colors.brand,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
  logoCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.brand + '55',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagEmoji: {
    fontSize: 28,
  },
  teamName: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  scoreBlock: {
    alignItems: 'center',
    flex: 1.2,
  },
  score: {
    color: Colors.white,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  halfLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
  },
  chip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  stadium: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
});
