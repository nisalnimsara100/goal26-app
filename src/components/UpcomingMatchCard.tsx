import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';

interface UpcomingMatchCardProps {
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  date: string;
  time: string;
  competition: string;
  isNext?: boolean;
}

export default function UpcomingMatchCard({
  homeTeam,
  awayTeam,
  homeFlag,
  awayFlag,
  date,
  time,
  competition,
  isNext = false,
}: UpcomingMatchCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, isNext && styles.cardNext]}
      activeOpacity={0.85}
    >
      <View style={styles.competition}>
        <Text style={styles.competitionText}>{competition}</Text>
      </View>

      <View style={styles.matchRow}>
        <View style={styles.teamMini}>
          <Text style={styles.flag}>{homeFlag}</Text>
          <Text style={styles.abbr}>{homeTeam}</Text>
        </View>
        <View style={styles.vsBlock}>
          <Text style={styles.vs}>VS</Text>
        </View>
        <View style={styles.teamMini}>
          <Text style={styles.flag}>{awayFlag}</Text>
          <Text style={styles.abbr}>{awayTeam}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerDate}>{date}</Text>
        <Text style={styles.footerTime}>{time}</Text>
      </View>

      {isNext && <View style={styles.nextIndicator} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    height: 140,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'space-between',
  },
  cardNext: {
    borderColor: Colors.brand,
    shadowColor: Colors.brand,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  competition: {
    alignSelf: 'flex-start',
  },
  competitionText: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamMini: {
    alignItems: 'center',
    gap: 4,
  },
  flag: {
    fontSize: 22,
  },
  abbr: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  vsBlock: {
    backgroundColor: Colors.border,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  vs: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerDate: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  footerTime: {
    color: Colors.brand,
    fontSize: 10,
    fontWeight: '700',
  },
  nextIndicator: {
    position: 'absolute',
    top: -1,
    left: -1,
    right: -1,
    height: 2,
    borderRadius: 20,
    backgroundColor: Colors.brand,
  },
});
