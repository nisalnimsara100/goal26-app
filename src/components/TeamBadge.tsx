import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Country primary kit colors & abbreviations
const TEAM_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  BRA: { bg: '#1A9B3C', text: '#FFD700', label: 'BRA' },
  ESP: { bg: '#C60B1E', text: '#FFD700', label: 'ESP' },
  FRA: { bg: '#002395', text: '#FFFFFF', label: 'FRA' },
  GER: { bg: '#1A1A1A', text: '#FFFFFF', label: 'GER' },
  ARG: { bg: '#74ACDF', text: '#FFFFFF', label: 'ARG' },
  POL: { bg: '#FFFFFF', text: '#DC143C', label: 'POL' },
  ENG: { bg: '#003090', text: '#FFFFFF', label: 'ENG' },
  IRA: { bg: '#239F40', text: '#FFFFFF', label: 'IRN' },
  CRC: { bg: '#001489', text: '#FFFFFF', label: 'CRC' },
  POR: { bg: '#006600', text: '#FFD700', label: 'POR' },
  URU: { bg: '#5FFFFF', text: '#002868', label: 'URU' },
  KOR: { bg: '#CD2E3A', text: '#FFFFFF', label: 'KOR' },
  JPN: { bg: '#BC002D', text: '#FFFFFF', label: 'JPN' },
  USA: { bg: '#002868', text: '#FFFFFF', label: 'USA' },
  MEX: { bg: '#006847', text: '#FFFFFF', label: 'MEX' },
  NED: { bg: '#FF6600', text: '#FFFFFF', label: 'NED' },
  MAR: { bg: '#C1272D', text: '#006233', label: 'MAR' },
  SEN: { bg: '#00853F', text: '#FDEF42', label: 'SEN' },
  DEN: { bg: '#C60C30', text: '#FFFFFF', label: 'DEN' },
  WAL: { bg: '#C8102E', text: '#FFFFFF', label: 'WAL' },
  SRB: { bg: '#C6363C', text: '#FFFFFF', label: 'SRB' },
  CMR: { bg: '#007A5E', text: '#CE1126', label: 'CMR' },
  GHA: { bg: '#006B3F', text: '#FCD116', label: 'GHA' },
  TUN: { bg: '#E70013', text: '#FFFFFF', label: 'TUN' },
  AUS: { bg: '#00008B', text: '#FFCD00', label: 'AUS' },
  SAU: { bg: '#006C35', text: '#FFFFFF', label: 'KSA' },
  BEL: { bg: '#000000', text: '#FDDA24', label: 'BEL' },
  CRO: { bg: '#FF0000', text: '#FFFFFF', label: 'CRO' },
  CAN: { bg: '#FF0000', text: '#FFFFFF', label: 'CAN' },
  QAT: { bg: '#8D1B3D', text: '#FFFFFF', label: 'QAT' },
  ECU: { bg: '#FFD100', text: '#034694', label: 'ECU' },
  CHE: { bg: '#FF0000', text: '#FFFFFF', label: 'SUI' },
};

interface TeamBadgeProps {
  code: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const SIZES = {
  sm: { circle: 28, font: 8, border: 1.5 },
  md: { circle: 44, font: 11, border: 2 },
  lg: { circle: 60, font: 14, border: 2.5 },
};

export default function TeamBadge({ code, size = 'md', showLabel = false }: TeamBadgeProps) {
  const cfg = TEAM_CONFIG[code] ?? { bg: '#333', text: '#FFF', label: code.slice(0, 3) };
  const dim = SIZES[size];

  return (
    <View style={styles.wrap}>
      <View style={[
        styles.circle,
        {
          width: dim.circle,
          height: dim.circle,
          borderRadius: dim.circle / 2,
          backgroundColor: cfg.bg,
          borderWidth: dim.border,
          borderColor: cfg.text + '55',
        }
      ]}>
        <Text style={[styles.label, { color: cfg.text, fontSize: dim.font }]}>
          {cfg.label}
        </Text>
      </View>
      {showLabel && (
        <Text style={styles.countryCode}>{cfg.label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 4 },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  label: { fontWeight: '900', letterSpacing: 0.3 },
  countryCode: { color: '#888', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
});
