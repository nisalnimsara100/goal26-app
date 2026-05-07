import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Image, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import SectionHeader from '../../components/SectionHeader';
import NewsCard from '../../components/NewsCard';

const { width } = Dimensions.get('window');

const TABS = ['Match', 'Updates', 'Highlights', 'Scores'];
const CATEGORIES = ['All News', 'Group Stage', 'Knockouts', 'Top Scorers', 'Venues'];

const IMG = {
  mbappe:  require('../../../assets/images/app/news_mbappe.png'),
  messi:   require('../../../assets/images/app/news_messi.png'),
  stadium: require('../../../assets/images/app/stadium_metlife.png'),
};

const NEWS_FEED = [
  {
    id: '1',
    headline: 'Brazil stuns Argentina with late Vinicius strike in Group F thriller',
    time: '12 min ago',
    category: 'GROUP F',
    img: IMG.mbappe,
  },
  {
    id: '2',
    headline: 'Mbappé reaches 10 World Cup goals — now level with Ronaldo',
    time: '45 min ago',
    category: 'TOP SCORERS',
    img: IMG.mbappe,
  },
  {
    id: '3',
    headline: 'SoFi Stadium ready for the historic 2026 Opening Ceremony',
    time: '2h ago',
    category: 'VENUES',
    img: IMG.stadium,
  },
  {
    id: '4',
    headline: 'Germany confirms 4-3-3 for decisive Group D clash with France',
    time: '3h ago',
    category: 'GROUP D',
    img: IMG.messi,
  },
];

export default function NewsScreen() {
  const [activeTab, setActiveTab] = useState('Match');
  const [activeCategory, setActiveCategory] = useState('All News');

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* ── BACKGROUND ATMOSPHERE ── */}
      <View style={s.creativeBgContainer}>
        <Image 
          source={require('../../../assets/images/app/header_bg.png')} 
          style={s.creativeBgImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(5, 11, 24, 0.6)', Colors.navyDeep]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <SafeAreaView style={s.safe} edges={['top']}>
        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={s.headerTitle}>Goal26 Feed</Text>
            <Text style={s.headerSub}>STAY UPDATED WITH WORLD CUP NEWS</Text>
          </View>
          <TouchableOpacity style={s.searchBtn}>
            <Ionicons name="search-outline" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Tab bar */}
        <View style={s.tabBar}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[s.tab, activeTab === tab && s.tabActive]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text style={[s.tabText, activeTab === tab && s.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.categoriesScroll}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[s.catChip, activeCategory === cat && s.catChipActive]}
                onPress={() => setActiveCategory(cat)}
                activeOpacity={0.8}
              >
                <Text style={[s.catText, activeCategory === cat && s.catTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Featured section */}
          <View style={s.section}>
            <SectionHeader icon="star" title="FEATURED STORY" />
            <NewsCard 
              headline={NEWS_FEED[0].headline}
              time={NEWS_FEED[0].time}
              category={NEWS_FEED[0].category}
              image={NEWS_FEED[0].img}
            />
          </View>

          {/* News list */}
          <View style={s.section}>
            <SectionHeader icon="newspaper" title="LATEST UPDATES" />
            {NEWS_FEED.slice(1).map((item) => (
              <NewsCard 
                key={item.id}
                headline={item.headline}
                time={item.time}
                category={item.category}
                image={item.img}
              />
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.navyDeep },
  safe: { flex: 1 },
  scroll: { flex: 1 },

  creativeBgContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  creativeBgImage: { width: '100%', height: '100%', opacity: 0.3 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 26,
    fontFamily: 'Raleway_900Black',
    letterSpacing: -0.5,
  },
  headerSub: {
    color: Colors.brand,
    fontSize: 10,
    fontFamily: 'Raleway_700Bold',
    letterSpacing: 1,
    marginTop: 2,
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBg,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.brand,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: 'Raleway_600SemiBold',
  },
  tabTextActive: {
    color: Colors.white,
    fontFamily: 'Raleway_800ExtraBold',
  },

  categoriesScroll: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catChipActive: {
    backgroundColor: Colors.brand + '15',
    borderColor: Colors.brand,
  },
  catText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: 'Raleway_700Bold',
  },
  catTextActive: {
    color: Colors.brand,
  },

  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
});
