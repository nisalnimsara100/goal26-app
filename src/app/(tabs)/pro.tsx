import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  StatusBar, Animated, Dimensions, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Components
import BenefitItem from '../../components/BenefitItem';
import PlanCard from '../../components/PlanCard';

const { width, height } = Dimensions.get('window');

const IMG_TROPHY = require('../../../assets/images/app/wc_trophy.png');

const BENEFITS = [
  { icon: 'tv-outline', text: 'All matches live, zero blackouts', sub: 'Watch every group, knockout & final' },
  { icon: 'ban-outline', text: 'Zero ads, ever', sub: 'Pure, uninterrupted match experience' },
  { icon: 'stats-chart-outline', text: 'Full stats & analytics', sub: 'Deep dive into every player & team' },
  { icon: 'notifications-outline', text: 'Live match alerts', sub: 'Goals, cards, results — instant push' },
];

export default function ProScreen() {
  const glowAnim = useRef(new Animated.Value(0.4)).current;
  const fadeIn   = useRef(new Animated.Value(0)).current;
  const slideUp  = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 2200, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0.4, duration: 2200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <SafeAreaView style={s.safe} edges={['top', 'bottom']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>

          {/* Top bar */}
          <View style={s.topBar}>
            <TouchableOpacity style={s.closeBtn}>
              <Ionicons name="chevron-down" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
            <View style={s.proBadge}>
              <MaterialCommunityIcons name="lightning-bolt" size={11} color={Colors.brand} />
              <Text style={s.proBadgeText}>PRO PASS</Text>
            </View>
            <View style={{ width: 36 }} />
          </View>

          {/* Hero section */}
          <Animated.View style={[s.heroSection, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>
            <Animated.View style={[s.radialGlow, { opacity: glowAnim }]} />
            <Image source={IMG_TROPHY} style={s.trophyImg} />
            <View style={s.badge26}>
              <Text style={s.badge26Text}>26</Text>
            </View>
          </Animated.View>

          {/* Title block */}
          <Animated.View style={[s.titleBlock, { opacity: fadeIn }]}>
            <Text style={s.appName}>GOAL26</Text>
            <Text style={s.proTitle}>Pro Pass</Text>
            <Text style={s.proSub}>The ultimate FIFA World Cup 2026™ companion</Text>
          </Animated.View>

          {/* Benefits */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <MaterialCommunityIcons name="star-circle" size={14} color={Colors.teal} />
            <Text style={s.cardHeaderText}>WHAT&apos;S INCLUDED</Text>
            </View>
            {BENEFITS.map((b, i) => (
              <BenefitItem 
                key={i} 
                {...b} 
                isLast={i === BENEFITS.length - 1} 
              />
            ))}
          </View>

          {/* Plan comparison */}
          <View style={s.plansRow}>
            <PlanCard 
              name="Free"
              price="LKR 0"
              per="/month forever"
              icon="person-outline"
              features={[
                { ok: true, text: '5 matches/week' },
                { ok: false, text: 'Ad-free experience' },
                { ok: false, text: 'Full stats access' },
                { ok: false, text: 'Live alerts' },
              ]}
            />
            <PlanCard 
              name="Pro"
              price="LKR 490"
              per="/month"
              icon="lightning-bolt"
              isPro
              bestValue
              features={[
                { ok: true, text: 'All matches live' },
                { ok: true, text: 'Ad-free experience' },
                { ok: true, text: 'Full stats access' },
                { ok: true, text: 'Live alerts' },
              ]}
            />
          </View>

          {/* CTA */}
          <View style={s.ctaSection}>
            <TouchableOpacity style={s.ctaBtn} activeOpacity={0.88}>
              <MaterialCommunityIcons name="lightning-bolt" size={20} color={Colors.white} />
              <Text style={s.ctaText}>Unlock Pro Pass</Text>
              <Ionicons name="arrow-forward" size={18} color={Colors.white} />
            </TouchableOpacity>

            <Text style={s.priceNote}>LKR 490 / month · Cancel anytime · No hidden fees</Text>

            <View style={s.trustRow}>
              {[
                { icon: 'shield-checkmark-outline', label: 'Secure' },
                { icon: 'flash-outline', label: 'Instant' },
                { icon: 'globe-outline', label: 'Worldwide' },
              ].map((t) => (
                <View key={t.label} style={s.trustPill}>
                  <Ionicons name={t.icon as any} size={13} color={Colors.brand} />
                  <Text style={s.trustText}>{t.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* FAQ */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="help-circle-outline" size={14} color={Colors.brand} />
              <Text style={s.cardHeaderText}>QUICK ANSWERS</Text>
            </View>
            {[
              { q: 'Can I cancel anytime?', a: 'Yes. No contracts, cancel from your profile anytime.' },
              { q: 'What payment methods?', a: 'Visa, Mastercard, PayPal, and local bank cards.' },
            ].map((faq, i) => (
              <TouchableOpacity key={i} style={[s.faqRow, i === 0 && s.faqBorder]}>
                <View style={s.faqQ}>
                  <Text style={s.faqQText}>{faq.q}</Text>
                  <Text style={s.faqAText}>{faq.a}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.navyDeep },
  safe: { flex: 1 },
  scroll: { paddingBottom: 40 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  proBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: 'rgba(59, 130, 246, 0.15)', borderRadius: 50, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.4)' },
  proBadgeText: { color: Colors.brandLight, fontSize: 11, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1.5 },

  heroSection: { height: height * 0.28, alignItems: 'center', justifyContent: 'center', marginTop: 8, marginBottom: 8 },
  radialGlow: {
    position: 'absolute', width: 240, height: 240, borderRadius: 120,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    shadowColor: Colors.brand, shadowOpacity: 0.7, shadowRadius: 80, shadowOffset: { width: 0, height: 0 },
  },
  trophyImg: { width: 160, height: 160, resizeMode: 'contain' },
  badge26: {
    position: 'absolute', bottom: 10, right: width * 0.15,
    backgroundColor: Colors.brand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10,
    shadowColor: Colors.brand, shadowOpacity: 0.8, shadowRadius: 10, shadowOffset: { width: 0, height: 0 },
  },
  badge26Text: { color: Colors.white, fontSize: 18, fontFamily: 'Raleway_900Black', letterSpacing: -0.5 },

  titleBlock: { alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  appName: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 4 },
  proTitle: { color: Colors.white, fontSize: 34, fontFamily: 'Raleway_900Black', letterSpacing: -0.5, textAlign: 'center' },
  proSub: { color: Colors.textSecondary, fontSize: 13, fontFamily: 'Raleway_500Medium', textAlign: 'center', marginTop: 8, lineHeight: 20, paddingHorizontal: 20 },

  card: { marginHorizontal: 16, backgroundColor: Colors.cardBg, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  cardHeaderText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 1.5 },

  plansRow: { flexDirection: 'row', marginHorizontal: 16, gap: 12, marginBottom: 20 },

  ctaSection: { paddingHorizontal: 16, marginBottom: 20 },
  ctaBtn: {
    height: 58, borderRadius: 29, backgroundColor: Colors.brand,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    shadowColor: Colors.brand, shadowOpacity: 0.5, shadowRadius: 20, shadowOffset: { width: 0, height: 6 },
    marginBottom: 14,
  },
  ctaText: { color: Colors.white, fontSize: 17, fontFamily: 'Raleway_900Black', letterSpacing: 0.3 },
  priceNote: { color: Colors.textSecondary, fontSize: 12, fontFamily: 'Raleway_400Regular', textAlign: 'center', marginBottom: 16 },
  trustRow: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  trustPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 7, backgroundColor: Colors.cardBg, borderRadius: 50, borderWidth: 1, borderColor: Colors.border },
  trustText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_600SemiBold' },

  faqRow: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  faqBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  faqQ: { flex: 1 },
  faqQText: { color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_700Bold', marginBottom: 3 },
  faqAText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_400Regular', lineHeight: 16 },
});
