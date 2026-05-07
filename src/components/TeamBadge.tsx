import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../constants/colors';

// FIFA code → ISO 3166-1 alpha-2 (lowercase) for flagcdn.com PNGs
// React Native Image cannot render SVGs from CDN — using PNG from flagcdn.com
const FIFA_TO_ISO: Record<string, string> = {
  // Hosts
  USA: 'us', MEX: 'mx', CAN: 'ca',
  // CONMEBOL
  ARG: 'ar', BRA: 'br', URU: 'uy', COL: 'co', ECU: 'ec',
  CHI: 'cl', PAR: 'py', PER: 'pe', VEN: 've',
  // UEFA
  FRA: 'fr', ENG: 'gb', POR: 'pt', ESP: 'es', BEL: 'be',
  NED: 'nl', GER: 'de', CRO: 'hr', ITA: 'it', SUI: 'ch',
  DEN: 'dk', AUT: 'at', UKR: 'ua', TUR: 'tr', POL: 'pl',
  HUN: 'hu', SRB: 'rs', SCO: 'gb', SVK: 'sk', GRE: 'gr',
  SLO: 'si', ALB: 'al',
  // CAF
  MAR: 'ma', SEN: 'sn', NGA: 'ng', EGY: 'eg', CIV: 'ci',
  ALG: 'dz', TUN: 'tn', MLI: 'ml', CMR: 'cm', GHA: 'gh',
  // AFC
  JPN: 'jp', KOR: 'kr', IRN: 'ir', KSA: 'sa', AUS: 'au',
  JOR: 'jo', UZB: 'uz', QAT: 'qa', CHN: 'cn', IND: 'in',
  // CONCACAF
  PAN: 'pa', CRC: 'cr', JAM: 'jm', HON: 'hn',
  // OFC
  NZL: 'nz',
};

// Fallback kit colors per team
const TEAM_COLORS: Record<string, { bg: string; text: string }> = {
  USA: { bg: '#002868', text: '#FFFFFF' }, MEX: { bg: '#006847', text: '#FFFFFF' },
  CAN: { bg: '#FF0000', text: '#FFFFFF' }, ARG: { bg: '#74ACDF', text: '#FFFFFF' },
  BRA: { bg: '#1A9B3C', text: '#FFD700' }, URU: { bg: '#5FFFFF', text: '#002868' },
  COL: { bg: '#FCD116', text: '#003893' }, ECU: { bg: '#FFD100', text: '#034694' },
  PAR: { bg: '#D52B1E', text: '#FFFFFF' }, FRA: { bg: '#002395', text: '#FFFFFF' },
  ENG: { bg: '#003090', text: '#FFFFFF' }, POR: { bg: '#006600', text: '#FFD700' },
  ESP: { bg: '#C60B1E', text: '#FFD700' }, BEL: { bg: '#000000', text: '#FDDA24' },
  NED: { bg: '#FF6600', text: '#FFFFFF' }, GER: { bg: '#1A1A1A', text: '#FFFFFF' },
  CRO: { bg: '#FF0000', text: '#FFFFFF' }, ITA: { bg: '#004BB3', text: '#FFFFFF' },
  SUI: { bg: '#FF0000', text: '#FFFFFF' }, DEN: { bg: '#C60C30', text: '#FFFFFF' },
  AUT: { bg: '#ED2939', text: '#FFFFFF' }, UKR: { bg: '#0057B7', text: '#FFD700' },
  TUR: { bg: '#E30A17', text: '#FFFFFF' }, POL: { bg: '#FFFFFF', text: '#DC143C' },
  HUN: { bg: '#436F4D', text: '#FFFFFF' }, MAR: { bg: '#C1272D', text: '#006233' },
  SEN: { bg: '#00853F', text: '#FDEF42' }, NGA: { bg: '#008751', text: '#FFFFFF' },
  EGY: { bg: '#C8102E', text: '#FFFFFF' }, CIV: { bg: '#FF8200', text: '#FFFFFF' },
  ALG: { bg: '#006233', text: '#FFFFFF' }, TUN: { bg: '#E70013', text: '#FFFFFF' },
  MLI: { bg: '#FCD116', text: '#FFFFFF' }, CMR: { bg: '#007A5E', text: '#CE1126' },
  JPN: { bg: '#BC002D', text: '#FFFFFF' }, KOR: { bg: '#CD2E3A', text: '#FFFFFF' },
  IRN: { bg: '#239F40', text: '#FFFFFF' }, KSA: { bg: '#006C35', text: '#FFFFFF' },
  AUS: { bg: '#00008B', text: '#FFCD00' }, JOR: { bg: '#CE1126', text: '#FFFFFF' },
  UZB: { bg: '#0099B5', text: '#FFFFFF' }, QAT: { bg: '#8D1B3D', text: '#FFFFFF' },
  PAN: { bg: '#DA121A', text: '#FFFFFF' }, CRC: { bg: '#001489', text: '#FFFFFF' },
  JAM: { bg: '#000000', text: '#FED100' }, NZL: { bg: '#000000', text: '#FFFFFF' },
};

interface TeamBadgeProps {
  code: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const SIZES = {
  sm: { circle: 28, font: 7 },
  md: { circle: 44, font: 10 },
  lg: { circle: 64, font: 13 },
};

export default function TeamBadge({ code, size = 'md', showLabel = false }: TeamBadgeProps) {
  const [imgError, setImgError] = useState(false);
  const iso = FIFA_TO_ISO[code];
  const colors = TEAM_COLORS[code] ?? { bg: '#333', text: '#FFF' };
  const dim = SIZES[size];

  // Use flagcdn.com — reliable PNG flags, circular clipping done via borderRadius + overflow:hidden
  const flagUrl = iso ? `https://flagcdn.com/w160/${iso}.png` : null;
  const showFlag = flagUrl && !imgError;

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.circle,
          {
            width: dim.circle,
            height: dim.circle,
            borderRadius: dim.circle / 2,
            backgroundColor: showFlag ? '#111' : colors.bg,
          },
        ]}
      >
        {showFlag ? (
          <Image
            source={{ uri: flagUrl }}
            style={{
              width: dim.circle,
              height: dim.circle,
              borderRadius: dim.circle / 2,
            }}
            resizeMode="cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <Text style={[styles.label, { color: colors.text, fontSize: dim.font }]}>
            {code.slice(0, 3)}
          </Text>
        )}
      </View>
      {showLabel && <Text style={styles.countryCode}>{code}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 4 },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  label: { fontFamily: 'Raleway_900Black', letterSpacing: 0.3 },
  countryCode: {
    color: Colors.textMuted,
    fontSize: 9,
    fontFamily: 'Raleway_700Bold',
    letterSpacing: 0.5,
  },
});
