import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface PlanFeature {
  ok: boolean;
  text: string;
}

interface PlanCardProps {
  name: string;
  price: string;
  per: string;
  features: PlanFeature[];
  isPro?: boolean;
  bestValue?: boolean;
  icon: string;
}

export default function PlanCard({
  name,
  price,
  per,
  features,
  isPro = false,
  bestValue = false,
  icon,
}: PlanCardProps) {
  return (
    <View style={[styles.card, isPro && styles.cardPro]}>
      {bestValue && (
        <View style={styles.bestBadge}>
          <MaterialCommunityIcons name="crown" size={9} color={Colors.amber} />
          <Text style={styles.bestBadgeText}>BEST VALUE</Text>
        </View>
      )}
      <View style={styles.header}>
        {isPro ? (
          <MaterialCommunityIcons name={icon as any} size={16} color={Colors.brand} />
        ) : (
          <Ionicons name={icon as any} size={16} color={Colors.textSecondary} />
        )}
        <Text style={[styles.name, isPro && { color: Colors.brand }]}>{name}</Text>
      </View>
      <Text style={[styles.price, isPro && { color: Colors.white }]}>{price}</Text>
      <Text style={styles.per}>{per}</Text>
      {features.map((f, i) => (
        <View key={i} style={styles.featureRow}>
          <Ionicons 
            name={f.ok ? 'checkmark-circle' : 'close-circle'} 
            size={14} 
            color={f.ok ? Colors.teal : Colors.textMuted} 
          />
          <Text style={[styles.featureText, !f.ok && { color: Colors.textMuted }]}>
            {f.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: Colors.cardBg, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: Colors.border },
  cardPro: { backgroundColor: 'rgba(59, 130, 246, 0.12)', borderWidth: 1.5, borderColor: 'rgba(59, 130, 246, 0.6)' },
  bestBadge: { 
    flexDirection: 'row', alignItems: 'center', gap: 3, 
    backgroundColor: 'rgba(245, 158, 11, 0.15)', paddingHorizontal: 7, paddingVertical: 3, 
    borderRadius: 50, alignSelf: 'flex-start', marginBottom: 8, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.4)' 
  },
  bestBadgeText: { color: Colors.amber, fontSize: 8, fontFamily: 'Raleway_800ExtraBold', letterSpacing: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  name: { color: Colors.textSecondary, fontSize: 13, fontFamily: 'Raleway_700Bold', textTransform: 'uppercase', letterSpacing: 1 },
  price: { color: Colors.brandLight, fontSize: 22, fontFamily: 'Raleway_900Black' },
  per: { color: Colors.textSecondary, fontSize: 10, fontFamily: 'Raleway_400Regular', marginBottom: 12 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  featureText: { color: Colors.textPrimary, fontSize: 11, fontFamily: 'Raleway_500Medium', flex: 1 },
});
