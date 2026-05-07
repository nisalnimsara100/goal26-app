import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface VenueCardProps {
  name: string;
  country: string;
  stadium: string;
  capacity: string;
  matches: number;
  image?: any;
  onClose: () => void;
}

export default function VenueCard({
  name,
  country,
  stadium,
  capacity,
  matches,
  image,
  onClose,
}: VenueCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.handle} />
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <View style={styles.countryRow}>
            <MaterialCommunityIcons name="map-marker" size={14} color={Colors.brand} />
            <Text style={styles.countryText}>{country.toUpperCase()}</Text>
          </View>
          <Text style={styles.cityName}>{name}</Text>
          <Text style={styles.stadiumName}>{stadium}</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Ionicons name="close" size={16} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {image && (
        <Image source={image} style={styles.stadiumImg} />
      )}

      <View style={styles.statsGrid}>
        {[
          { icon: 'people-outline', label: 'Capacity', value: capacity, color: Colors.brand },
          { icon: 'football-outline', label: 'Matches', value: `${matches} games`, color: Colors.teal },
          { icon: 'flag-outline', label: 'Nation', value: country, color: Colors.amber },
          { icon: 'star-outline', label: 'Status', value: 'Confirmed', color: Colors.teal },
        ].map((st) => (
          <View key={st.label} style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: st.color + '18' }]}>
              <Ionicons name={st.icon as any} size={16} color={st.color} />
            </View>
            <View>
              <Text style={styles.statLabel}>{st.label}</Text>
              <Text style={styles.statValue}>{st.value}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 16, backgroundColor: Colors.cardBg, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: Colors.border, alignSelf: 'center', marginTop: 10, marginBottom: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 14 },
  titleBlock: { flex: 1 },
  countryRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  countryText: { color: Colors.brand, fontSize: 10, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 0.5 },
  cityName: { color: Colors.textPrimary, fontSize: 22, fontFamily: 'Raleway_900Black', letterSpacing: -0.3 },
  stadiumName: { color: Colors.textSecondary, fontSize: 12, fontFamily: 'Raleway_500Medium', marginTop: 2 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  stadiumImg: { width: '100%', height: 130, resizeMode: 'cover' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 10, gap: 8 },
  statBox: { 
    width: '47%', 
    backgroundColor: 'rgba(5, 11, 24, 0.4)', 
    borderRadius: 14, 
    padding: 12, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    flexDirection: 'row',
    alignItems: 'center', 
    gap: 10 
  },
  statIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  statLabel: { color: Colors.textSecondary, fontSize: 8, fontFamily: 'Raleway_700Bold', letterSpacing: 0.5, textTransform: 'uppercase' },
  statValue: { color: Colors.textPrimary, fontSize: 12, fontFamily: 'Raleway_800ExtraBold' },
});
