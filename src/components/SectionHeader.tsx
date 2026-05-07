import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface SectionHeaderProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onSeeAll?: () => void;
  seeAllText?: string;
}

export default function SectionHeader({
  icon,
  title,
  subtitle,
  onSeeAll,
  seeAllText = 'See all →',
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Ionicons name={icon} size={14} color={Colors.brand} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {subtitle ? (
        <Text style={styles.subtitle}>{subtitle}</Text>
      ) : onSeeAll ? (
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>{seeAllText}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: 'Raleway_700Bold',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 10,
    fontFamily: 'Raleway_600SemiBold',
    letterSpacing: 1,
  },
  seeAll: {
    color: Colors.brandLight,
    fontSize: 12,
    fontFamily: 'Raleway_700Bold',
  },
});
