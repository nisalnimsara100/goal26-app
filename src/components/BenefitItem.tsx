import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface BenefitItemProps {
  icon: string;
  text: string;
  sub: string;
  isLast?: boolean;
}

export default function BenefitItem({
  icon,
  text,
  sub,
  isLast = false,
}: BenefitItemProps) {
  return (
    <View style={[styles.container, !isLast && styles.border]}>
      <View style={styles.checkCircle}>
        <Ionicons name="checkmark" size={14} color={Colors.teal} />
      </View>
      <View style={styles.iconBox}>
        <Ionicons name={icon as any} size={18} color={Colors.brand} />
      </View>
      <View style={styles.textBox}>
        <Text style={styles.mainText}>{text}</Text>
        <Text style={styles.subText}>{sub}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  border: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(45, 212, 191, 0.15)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(45, 212, 191, 0.3)' },
  iconBox: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.brand + '18' },
  textBox: { flex: 1 },
  mainText: { color: Colors.textPrimary, fontSize: 14, fontFamily: 'Raleway_700Bold', marginBottom: 2 },
  subText: { color: Colors.textSecondary, fontSize: 11, fontFamily: 'Raleway_400Regular' },
});
