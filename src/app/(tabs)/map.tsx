import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Dimensions, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import VenueCard from '../../components/VenueCard';

const { width, height } = Dimensions.get('window');

const IMG_SOFI   = require('../../../assets/images/app/stadium_sofi.png');
const IMG_METLIFE = require('../../../assets/images/app/stadium_metlife.png');

const HOST_CITIES = [
  { id: 'nyc',  name: 'New York',      country: 'USA',    x: 0.73, y: 0.34, stadium: 'MetLife Stadium',          capacity: '82,500', matches: 8, img: 'metlife', flag: '🇺🇸' },
  { id: 'la',   name: 'Los Angeles',   country: 'USA',    x: 0.12, y: 0.48, stadium: 'SoFi Stadium',             capacity: '70,000', matches: 7, img: 'sofi',    flag: '🇺🇸' },
  { id: 'dal',  name: 'Dallas',        country: 'USA',    x: 0.43, y: 0.56, stadium: 'AT&T Stadium',             capacity: '80,000', matches: 6, img: null,      flag: '🇺🇸' },
  { id: 'sf',   name: 'San Francisco', country: 'USA',    x: 0.08, y: 0.40, stadium: "Levi's Stadium",           capacity: '68,500', matches: 6, img: null,      flag: '🇺🇸' },
  { id: 'mia',  name: 'Miami',         country: 'USA',    x: 0.67, y: 0.64, stadium: 'Hard Rock Stadium',        capacity: '65,000', matches: 6, img: null,      flag: '🇺🇸' },
  { id: 'atl',  name: 'Atlanta',       country: 'USA',    x: 0.63, y: 0.54, stadium: 'Mercedes-Benz Stadium',    capacity: '75,000', matches: 6, img: null,      flag: '🇺🇸' },
  { id: 'sea',  name: 'Seattle',       country: 'USA',    x: 0.10, y: 0.22, stadium: 'Lumen Field',             capacity: '69,000', matches: 5, img: null,      flag: '🇺🇸' },
  { id: 'bos',  name: 'Boston',        country: 'USA',    x: 0.77, y: 0.28, stadium: 'Gillette Stadium',         capacity: '68,800', matches: 5, img: null,      flag: '🇺🇸' },
  { id: 'kc',   name: 'Kansas City',   country: 'USA',    x: 0.50, y: 0.43, stadium: 'Arrowhead Stadium',        capacity: '76,400', matches: 5, img: null,      flag: '🇺🇸' },
  { id: 'hou',  name: 'Houston',       country: 'USA',    x: 0.44, y: 0.62, stadium: 'NRG Stadium',             capacity: '72,220', matches: 5, img: null,      flag: '🇺🇸' },
  { id: 'phi',  name: 'Philadelphia',  country: 'USA',    x: 0.72, y: 0.35, stadium: 'Lincoln Financial Field',  capacity: '69,800', matches: 5, img: null,      flag: '🇺🇸' },
  { id: 'tor',  name: 'Toronto',       country: 'Canada', x: 0.66, y: 0.26, stadium: 'BMO Field',               capacity: '45,000', matches: 6, img: null,      flag: '🇨🇦' },
  { id: 'van',  name: 'Vancouver',     country: 'Canada', x: 0.11, y: 0.18, stadium: 'BC Place',               capacity: '54,500', matches: 6, img: null,      flag: '🇨🇦' },
  { id: 'cdmx', name: 'Mexico City',   country: 'Mexico', x: 0.37, y: 0.76, stadium: 'Estadio Azteca',         capacity: '87,000', matches: 7, img: null,      flag: '🇲🇽' },
  { id: 'gdl',  name: 'Guadalajara',   country: 'Mexico', x: 0.30, y: 0.74, stadium: 'Estadio Akron',          capacity: '45,600', matches: 5, img: null,      flag: '🇲🇽' },
  { id: 'mty',  name: 'Monterrey',     country: 'Mexico', x: 0.39, y: 0.70, stadium: 'Estadio BBVA',           capacity: '51,350', matches: 5, img: null,      flag: '🇲🇽' },
];

const MAP_H = height * 0.44;
const MAP_W = width - 32;

export default function MapScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);

  const selectedCity = HOST_CITIES.find((c) => c.id === selected);
  const filtered = activeCountry ? HOST_CITIES.filter((c) => c.country === activeCountry) : HOST_CITIES;

  const stageImg = selectedCity?.img === 'sofi' ? IMG_SOFI : IMG_METLIFE;

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <SafeAreaView style={s.safe} edges={['top']}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <MaterialCommunityIcons name="map-marker-multiple" size={24} color={Colors.brand} />
            <View>
              <Text style={s.headerTitle}>Host Cities</Text>
              <Text style={s.headerSub}>16 Venues across 3 Nations</Text>
            </View>
          </View>
        </View>

        {/* Country filter pills */}
        <View style={s.countryFilter}>
          {[null, 'USA', 'Canada', 'Mexico'].map((c) => (
            <TouchableOpacity
              key={c ?? 'all'}
              style={[s.filterPill, activeCountry === c && s.filterPillActive]}
              onPress={() => setActiveCountry(c)}
              activeOpacity={0.8}
            >
              <Text style={[s.filterText, activeCountry === c && s.filterTextA]}>
                {c ?? 'All'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Map */}
        <View style={[s.mapContainer, { height: MAP_H }]}>
          <View style={s.mapBg} />

          {/* Country labels */}
          <Text style={[s.mapLabel, { top: '22%', left: '38%' }]}>UNITED STATES</Text>
          <Text style={[s.mapLabel, { top: '12%', left: '40%' }]}>CANADA</Text>
          <Text style={[s.mapLabel, { top: '72%', left: '32%' }]}>MEXICO</Text>

          {/* City dots */}
          {HOST_CITIES.map((city) => {
            const isSelected = selected === city.id;
            const isFiltered = activeCountry && city.country !== activeCountry;
            return (
              <TouchableOpacity
                key={city.id}
                style={[
                  s.cityPin,
                  { left: city.x * MAP_W - 18, top: city.y * MAP_H - 18 },
                  isFiltered && { opacity: 0.25 },
                ]}
                onPress={() => setSelected(isSelected ? null : city.id)}
                activeOpacity={0.8}
              >
                <View style={[s.aura, isSelected && s.auraActive]} />
                <View style={[s.dot, isSelected && s.dotActive]}>
                  {isSelected && <MaterialCommunityIcons name="stadium" size={10} color={Colors.white} />}
                </View>
                {isSelected && (
                  <View style={s.cityLabelBox}>
                    <Text style={s.cityLabelText}>{city.name}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}

          {/* Map legend */}
          <View style={s.mapLegend}>
            <View style={s.mapLegendRow}>
              <View style={[s.legendDot, { backgroundColor: Colors.teal }]} />
              <Text style={s.legendTxt}>Selected</Text>
            </View>
            <View style={s.mapLegendRow}>
              <View style={[s.legendDot, { backgroundColor: Colors.brand }]} />
              <Text style={s.legendTxt}>Venue</Text>
            </View>
          </View>
        </View>

        {/* Stats row */}
        <View style={s.statsRow}>
          {[
            { country: 'USA', count: 11, icon: 'flag-outline', color: Colors.brand },
            { country: 'Canada', count: 2, icon: 'flag-outline', color: Colors.teal },
            { country: 'Mexico', count: 3, icon: 'flag-outline', color: Colors.amber },
          ].map((item) => (
            <TouchableOpacity
              key={item.country}
              style={[s.statCard, activeCountry === item.country && { borderColor: item.color, backgroundColor: item.color + '12' }]}
              onPress={() => setActiveCountry(activeCountry === item.country ? null : item.country)}
              activeOpacity={0.8}
            >
              <Ionicons name={item.icon as any} size={16} color={item.color} />
              <Text style={[s.statCount, { color: item.color }]}>{item.count}</Text>
              <Text style={s.statCountry}>{item.country}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom sheet Area */}
        <ScrollView style={s.bottomArea} showsVerticalScrollIndicator={false}>
          {selectedCity ? (
            <VenueCard 
              {...selectedCity} 
              image={selectedCity.img ? stageImg : null}
              onClose={() => setSelected(null)}
            />
          ) : (
            <View style={s.hintCard}>
              <MaterialCommunityIcons name="gesture-tap" size={24} color={Colors.brand} />
              <View>
                <Text style={s.hintTitle}>Tap any dot on the map</Text>
                <Text style={s.hintSub}>to view stadium details and match schedule</Text>
              </View>
            </View>
          )}
          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.navyDeep },
  safe: { flex: 1 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { color: Colors.white, fontSize: 22, fontFamily: 'Raleway_900Black', letterSpacing: -0.5 },
  headerSub: { color: Colors.brand, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 0.5, marginTop: 1 },

  countryFilter: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8, gap: 8 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 50, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  filterPillActive: { backgroundColor: Colors.brand, borderColor: Colors.brand },
  filterText: { color: Colors.textSecondary, fontSize: 12, fontFamily: 'Raleway_600SemiBold' },
  filterTextA: { color: Colors.white, fontFamily: 'Raleway_800ExtraBold' },

  mapContainer: { marginHorizontal: 16, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, position: 'relative', marginBottom: 10 },
  mapBg: { ...StyleSheet.absoluteFillObject, backgroundColor: '#05080F' },
  mapLabel: { position: 'absolute', color: '#2A2A40', fontSize: 9, fontFamily: 'Raleway_900Black', letterSpacing: 2, textTransform: 'uppercase' },

  cityPin: { position: 'absolute', width: 36, height: 44, alignItems: 'center' },
  aura: { position: 'absolute', width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.brand + '15', top: 3, left: 3 },
  auraActive: { backgroundColor: Colors.teal + '30', width: 36, height: 36, top: 0, left: 0 },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: Colors.brand, marginTop: 8, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.brand, shadowOpacity: 0.8, shadowRadius: 4, shadowOffset: { width: 0, height: 0 } },
  dotActive: { backgroundColor: Colors.teal, width: 20, height: 20, borderRadius: 10, shadowColor: Colors.teal, marginTop: 5 },
  cityLabelBox: { backgroundColor: Colors.black + 'CC', paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6, marginTop: 2, borderWidth: 1, borderColor: Colors.teal + '40' },
  cityLabelText: { color: Colors.teal, fontSize: 8, fontFamily: 'Raleway_700Bold' },

  mapLegend: { position: 'absolute', bottom: 10, right: 10, gap: 4 },
  mapLegendRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendTxt: { color: Colors.textSecondary, fontSize: 8, fontFamily: 'Raleway_600SemiBold' },

  statsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginBottom: 12 },
  statCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: Colors.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: Colors.border },
  statCount: { fontSize: 18, fontFamily: 'Raleway_900Black' },
  statCountry: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_600SemiBold', flex: 1 },

  bottomArea: { flex: 1 },
  hintCard: { marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: Colors.border },
  hintTitle: { color: Colors.textPrimary, fontSize: 14, fontFamily: 'Raleway_700Bold' },
  hintSub: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_400Regular', marginTop: 2 },
});
