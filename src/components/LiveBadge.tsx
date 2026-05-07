import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface LiveBadgeProps {
  time?: string;
}

export default function LiveBadge({ time }: LiveBadgeProps) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.2, duration: 600, easing: Easing.ease, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 600, easing: Easing.ease, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={s.row}>
      {/* LIVE pill */}
      <View style={s.livePill}>
        <Animated.View style={[s.pulseDot, { opacity: pulse }]} />
        <Text style={s.liveText}>LIVE</Text>
      </View>

      {/* Time pill */}
      {time && (
        <View style={s.timePill}>
          <MaterialCommunityIcons name="timer-outline" size={11} color={Colors.teal} />
          <Text style={s.timeText}>{time}</Text>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  livePill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: Colors.brand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 50,
    shadowColor: Colors.brand, shadowOpacity: 0.5, shadowRadius: 8, shadowOffset: { width: 0, height: 0 },
  },
  pulseDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  liveText: { color: Colors.white, fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  timePill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: Colors.teal + '18', borderRadius: 50,
    paddingHorizontal: 10, paddingVertical: 5,
    borderWidth: 1, borderColor: Colors.teal + '50',
  },
  timeText: { color: Colors.teal, fontSize: 12, fontWeight: '700' },
});
