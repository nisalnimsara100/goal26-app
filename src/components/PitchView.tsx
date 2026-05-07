import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../constants/colors';

const { width } = Dimensions.get('window');
const PITCH_W = width - 32;
const PITCH_H = (PITCH_W * 3) / 2;

interface Player {
  name: string;
  pos: string;
  x: number;
  y: number;
}

interface PitchViewProps {
  homeLineup: Player[];
  awayLineup: Player[];
  homeColor?: string;
  awayColor?: string;
}

export default function PitchView({
  homeLineup,
  awayLineup,
  homeColor = Colors.teal,
  awayColor = Colors.amber,
}: PitchViewProps) {
  return (
    <View style={[styles.pitch, { width: PITCH_W, height: PITCH_H }]}>
      {/* Field markings */}
      <View style={styles.midLine} />
      <View style={styles.centerCircle} />
      <View style={styles.boxTop} />
      <View style={styles.boxBottom} />
      <View style={styles.centerSpot} />

      {/* Home Players */}
      {homeLineup.map((p) => (
        <View key={p.name} style={[styles.player, { left: p.x * PITCH_W - 24, top: p.y * PITCH_H - 22 }]}>
          <View style={[styles.dot, { backgroundColor: homeColor }]}>
            <Text style={styles.posText}>{p.pos}</Text>
          </View>
          <Text style={[styles.nameText, { color: homeColor }]}>{p.name}</Text>
        </View>
      ))}

      {/* Away Players */}
      {awayLineup.map((p) => (
        <View key={p.name} style={[styles.player, { left: p.x * PITCH_W - 24, top: p.y * PITCH_H - 22 }]}>
          <View style={[styles.dot, { backgroundColor: awayColor }]}>
            <Text style={styles.posText}>{p.pos}</Text>
          </View>
          <Text style={[styles.nameText, { color: awayColor }]}>{p.name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pitch: { 
    backgroundColor: '#020617', 
    borderRadius: 18, 
    overflow: 'hidden', 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.1)', 
    alignSelf: 'center', 
    marginBottom: 14 
  },
  midLine: { position: 'absolute', left: 0, right: 0, top: '50%', height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  centerCircle: { position: 'absolute', width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', top: '50%', left: '50%', marginLeft: -32, marginTop: -32 },
  boxTop: { position: 'absolute', width: '50%', height: '18%', top: 0, left: '25%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderTopWidth: 0 },
  boxBottom: { position: 'absolute', width: '50%', height: '18%', bottom: 0, left: '25%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderBottomWidth: 0 },
  centerSpot: { position: 'absolute', width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.1)', top: '50%', left: '50%', marginLeft: -3, marginTop: -3 },
  player: { position: 'absolute', width: 48, alignItems: 'center' },
  dot: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)' },
  posText: { color: Colors.white, fontSize: 7, fontFamily: 'Raleway_900Black', letterSpacing: 0.3 },
  nameText: { fontSize: 7.5, fontFamily: 'Raleway_700Bold', textAlign: 'center', marginTop: 2 },
});
