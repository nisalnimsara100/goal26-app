import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';

const TABS = ['Match', 'Updates', 'Highlights', 'Scores'];

const CATEGORIES = ['World Cup', 'Group Stage', 'Knockouts', 'Top Scorers', 'Transfers'];

const NEWS_FEED = [
  {
    id: '1',
    headline: 'Brazil stuns Argentina with late Vinicius strike in Group F thriller',
    source: 'FIFA Official',
    time: '12 min ago',
    category: 'World Cup',
    emoji: '🇧🇷',
    featured: true,
  },
  {
    id: '2',
    headline: 'Mbappé reaches 10 World Cup goals — now level with Ronaldo',
    source: 'L\'Équipe',
    time: '45 min ago',
    category: 'Top Scorers',
    emoji: '🇫🇷',
    featured: false,
  },
  {
    id: '3',
    headline: 'England dominate Group B after 3-0 win vs Iran in Dallas',
    source: 'BBC Sport',
    time: '1h ago',
    category: 'Group Stage',
    emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    featured: false,
  },
  {
    id: '4',
    headline: 'Germany confirms 4-3-3 for decisive Group D clash with France',
    source: 'DFB',
    time: '2h ago',
    category: 'Group Stage',
    emoji: '🇩🇪',
    featured: false,
  },
  {
    id: '5',
    headline: 'Lionel Messi says this could be his final World Cup match',
    source: 'TyC Sports',
    time: '3h ago',
    category: 'World Cup',
    emoji: '🇦🇷',
    featured: false,
  },
  {
    id: '6',
    headline: 'Spain reaches Round of 16 with perfect Group E record',
    source: 'Marca',
    time: '4h ago',
    category: 'Knockouts',
    emoji: '🇪🇸',
    featured: false,
  },
];

export default function NewsScreen() {
  const [activeTab, setActiveTab] = useState('Match');
  const [activeCategory, setActiveCategory] = useState('World Cup');

  const featuredStory = NEWS_FEED[0];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.black} />
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Goal26 Feed</Text>
          <TouchableOpacity style={styles.searchBtn}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Tab bar */}
        <View style={styles.tabBar}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
                onPress={() => setActiveCategory(cat)}
                activeOpacity={0.8}
              >
                <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Featured / Trending card */}
          <View style={styles.featuredCard}>
            <View style={styles.featuredBg}>
              <Text style={styles.featuredEmoji}>{featuredStory.emoji}</Text>
            </View>
            {/* Gradient overlay */}
            <View style={styles.featuredOverlay} />
            <View style={styles.featuredContent}>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryTagText}>{featuredStory.category.toUpperCase()}</Text>
              </View>
              <Text style={styles.featuredHeadline}>{featuredStory.headline}</Text>
              <View style={styles.featuredMeta}>
                <Text style={styles.featuredSource}>{featuredStory.source}</Text>
                <Text style={styles.featuredTime}>{featuredStory.time}</Text>
              </View>
            </View>
          </View>

          {/* News list */}
          <View style={styles.newsList}>
            <Text style={styles.sectionLabel}>LATEST UPDATES</Text>
            {NEWS_FEED.slice(1).map((item) => (
              <TouchableOpacity key={item.id} style={styles.newsItem} activeOpacity={0.8}>
                {/* Thumbnail placeholder */}
                <View style={styles.thumbBox}>
                  <Text style={styles.thumbEmoji}>{item.emoji}</Text>
                </View>

                <View style={styles.newsText}>
                  <Text style={styles.newsCat}>{item.category.toUpperCase()}</Text>
                  <Text style={styles.newsHeadline} numberOfLines={2}>{item.headline}</Text>
                  <View style={styles.newsMeta}>
                    <Text style={styles.newsSource}>{item.source}</Text>
                    <Text style={styles.newsTime}>{item.time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.black },
  safe: { flex: 1 },
  scroll: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: { fontSize: 16 },

  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 50,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 50,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.white,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    color: Colors.black,
    fontWeight: '800',
  },

  categoriesScroll: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 50,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  catChipActive: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  catText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  catTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },

  featuredCard: {
    marginHorizontal: 16,
    height: 220,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featuredBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredEmoji: {
    fontSize: 100,
    opacity: 0.25,
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // Simulate gradient with solid bottom portion
    top: '40%',
    background: 'linear-gradient(transparent, rgba(0,0,0,0.95))',
  },
  featuredContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  categoryTag: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.brand,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  categoryTagText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  featuredHeadline: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 8,
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredSource: {
    color: Colors.brand,
    fontSize: 11,
    fontWeight: '700',
  },
  featuredTime: {
    color: Colors.textSecondary,
    fontSize: 11,
  },

  newsList: { paddingHorizontal: 16 },
  sectionLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },

  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  thumbBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumbEmoji: { fontSize: 32 },
  newsText: { flex: 1 },
  newsCat: {
    color: Colors.brand,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 3,
  },
  newsHeadline: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 6,
  },
  newsMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  newsSource: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  newsTime: {
    color: Colors.textMuted,
    fontSize: 10,
  },
});
