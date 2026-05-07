import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface NewsCardProps {
  headline: string;
  time: string;
  category: string;
  image: any;
  onPress?: () => void;
}

export default function NewsCard({ headline, time, category, image, onPress }: NewsCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.88} onPress={onPress}>
      <ImageBackground source={image} style={styles.bg} imageStyle={{ borderRadius: 20 }}>
        <View style={styles.gradient} />
        <View style={styles.content}>
          <View style={styles.catBadge}>
            <MaterialCommunityIcons name="shield-star" size={9} color={Colors.white} />
            <Text style={styles.catText}>{category}</Text>
          </View>
          <Text style={styles.headline}>{headline}</Text>
          <View style={styles.meta}>
            <Ionicons name="time-outline" size={11} color="rgba(255,255,255,0.6)" />
            <Text style={styles.time}>{time}</Text>
            <View style={styles.readMoreBtn}>
              <Text style={styles.readMoreText}>Read</Text>
              <Ionicons name="arrow-forward" size={10} color={Colors.brand} />
            </View>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, overflow: 'hidden', marginBottom: 12, height: 190 },
  bg: { flex: 1, justifyContent: 'flex-end' },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 20,
  },
  content: {
    padding: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
  },
  catBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start',
    backgroundColor: Colors.brand, paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, marginBottom: 7,
  },
  catText: { color: Colors.white, fontSize: 9, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1 },
  headline: { color: Colors.white, fontSize: 14, fontFamily: 'Raleway_800ExtraBold', lineHeight: 20, marginBottom: 8 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  time: { color: 'rgba(255,255,255,0.6)', fontSize: 11, flex: 1 },
  readMoreBtn: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  readMoreText: { color: Colors.brandLight, fontSize: 11, fontFamily: 'Raleway_700Bold' },
});
