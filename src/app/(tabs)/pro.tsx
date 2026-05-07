import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  StatusBar, Animated, Dimensions, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const { width, height } = Dimensions.get('window');

const IMG_TROPHY = require('../../../assets/images/app/wc_trophy.png');

const BENEFITS = [
  { icon: 'tv-outline', lib: 'ionicons', text: 'All matches live, zero blackouts', sub: 'Watch every group, knockout & final' },
  { icon: 'ban-outline', lib: 'ionicons', text: 'Zero ads, ever', sub: 'Pure, uninterrupted match experience' },
  { icon: 'stats-chart-outline', lib: 'ionicons', text: 'Full stats & analytics', sub: 'Deep dive into every player & team' },
  { icon: 'notifications-outline', lib: 'ionicons', text: 'Live match alerts', sub: 'Goals, cards, results — instant push' },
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
            {/* Animated radial glow */}
            <Animated.View style={[s.radialGlow, { opacity: glowAnim }]} />

            {/* Trophy image */}
            <Image source={IMG_TROPHY} style={s.trophyImg} />

            {/* 26 badge overlay */}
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
          <View style={s.benefitsCard}>
            <View style={s.benefitsTitle}>
              <MaterialCommunityIcons name="star-circle" size={14} color={Colors.teal} />
              <Text style={s.benefitsTitleText}>WHAT'S INCLUDED</Text>
            </View>
            {BENEFITS.map((b, i) => (
              <View key={i} style={[s.benefit, i < BENEFITS.length - 1 && s.benefitBorder]}>
                <View style={s.checkCircle}>
                  <Ionicons name="checkmark" size={14} color={Colors.teal} />
                </View>
                <View style={[s.benefitIconBox, { backgroundColor: Colors.brand + '18' }]}>
                  <Ionicons name={b.icon as any} size={18} color={Colors.brand} />
                </View>
                <View style={s.benefitText}>
                  <Text style={s.benefitMain}>{b.text}</Text>
                  <Text style={s.benefitSub}>{b.sub}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Plan comparison */}
          <View style={s.plansRow}>
            <View style={s.planCard}>
              <View style={s.planHeader}>
                <Ionicons name="person-outline" size={16} color={Colors.textSecondary} />
                <Text style={s.planName}>Free</Text>
              </View>
              <Text style={s.planPrice}>LKR 0</Text>
              <Text style={s.planPer}>/month forever</Text>
              {[
                { ok: true, text: '5 matches/week' },
                { ok: false, text: 'Ad-free experience' },
                { ok: false, text: 'Full stats access' },
                { ok: false, text: 'Live alerts' },
              ].map((f, i) => (
                <View key={i} style={s.planFeatureRow}>
                  <Ionicons name={f.ok ? 'checkmark-circle' : 'close-circle'} size={14} color={f.ok ? Colors.teal : Colors.textMuted} />
                  <Text style={[s.planFeature, !f.ok && { color: Colors.textMuted }]}>{f.text}</Text>
                </View>
              ))}
            </View>

            <View style={s.planCardPro}>
              <View style={s.bestBadge}>
                <MaterialCommunityIcons name="crown" size={9} color={Colors.amber} />
                <Text style={s.bestBadgeText}>BEST VALUE</Text>
              </View>
              <View style={s.planHeader}>
                <MaterialCommunityIcons name="lightning-bolt" size={16} color={Colors.brand} />
                <Text style={[s.planName, { color: Colors.brand }]}>Pro</Text>
              </View>
              <Text style={[s.planPrice, { color: Colors.white }]}>LKR 490</Text>
              <Text style={s.planPer}>/month</Text>
              {[
                { ok: true, text: 'All matches live' },
                { ok: true, text: 'Ad-free experience' },
                { ok: true, text: 'Full stats access' },
                { ok: true, text: 'Live alerts' },
              ].map((f, i) => (
                <View key={i} style={s.planFeatureRow}>
                  <Ionicons name="checkmark-circle" size={14} color={Colors.teal} />
                  <Text style={s.planFeature}>{f.text}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* CTA */}
          <View style={s.ctaSection}>
            <TouchableOpacity style={s.ctaBtn} activeOpacity={0.88}>
              <MaterialCommunityIcons name="lightning-bolt" size={20} color={Colors.white} />
              <Text style={s.ctaText}>Unlock Pro Pass</Text>
              <Ionicons name="arrow-forward" size={18} color={Colors.white} />
            </TouchableOpacity>

            <Text style={s.priceNote}>LKR 490 / month · Cancel anytime · No hidden fees</Text>

            {/* Trust signals */}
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

          {/* FAQ mini */}
          <View style={s.faqCard}>
            <View style={s.faqHeader}>
              <Ionicons name="help-circle-outline" size={14} color={Colors.brand} />
              <Text style={s.faqTitle}>QUICK ANSWERS</Text>
            </View>
            {[
              { q: 'Can I cancel anytime?', a: 'Yes. No contracts, cancel from your profile anytime.' },
              { q: 'What payment methods?', a: 'Visa, Mastercard, PayPal, and local bank cards.' },
              { q: 'Is it available worldwide?', a: 'Yes, Goal26 Pro is available in all 195 countries.' },
            ].map((faq, i) => (
              <TouchableOpacity key={i} style={[s.faqRow, i < 2 && s.faqBorder]}>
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

  benefitsCard: { marginHorizontal: 16, backgroundColor: Colors.cardBg, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, marginBottom: 16 },
  benefitsTitle: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  benefitsTitleText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 1.5 },
  benefit: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  benefitBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(45, 212, 191, 0.15)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(45, 212, 191, 0.3)' },
  benefitIconBox: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  benefitText: { flex: 1 },
  benefitMain: { color: Colors.textPrimary, fontSize: 14, fontFamily: 'Raleway_700Bold', marginBottom: 2 },
  benefitSub: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_400Regular' },

  plansRow: { flexDirection: 'row', marginHorizontal: 16, gap: 12, marginBottom: 20 },
  planCard: { flex: 1, backgroundColor: Colors.cardBg, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: Colors.border },
  planCardPro: { flex: 1, backgroundColor: 'rgba(59, 130, 246, 0.12)', borderRadius: 18, padding: 14, borderWidth: 1.5, borderColor: 'rgba(59, 130, 246, 0.6)' },
  bestBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(245, 158, 11, 0.15)', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 50, alignSelf: 'flex-start', marginBottom: 8, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.4)' },
  bestBadgeText: { color: Colors.amber, fontSize: 8, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1 },
  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  planName: { color: Colors.textSecondary, fontSize: 13, fontFamily: 'Raleway_700Bold', textTransform: 'uppercase', letterSpacing: 1 },
  planPrice: { color: Colors.brandLight, fontSize: 22, fontFamily: 'Raleway_900Black' },
  planPer: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_400Regular', marginBottom: 12 },
  planFeatureRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  planFeature: { color: Colors.textPrimary, fontSize: 11, fontFamily: 'Raleway_500Medium', flex: 1 },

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

  faqCard: { marginHorizontal: 16, backgroundColor: Colors.cardBg, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  faqHeader: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  faqTitle: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_700Bold', letterSpacing: 1.5 },
  faqRow: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  faqBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  faqQ: { flex: 1 },
  faqQText: { color: Colors.textPrimary, fontSize: 13, fontFamily: 'Raleway_700Bold', marginBottom: 3 },
  faqAText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_400Regular', lineHeight: 16 },
});
