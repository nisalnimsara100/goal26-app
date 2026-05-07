import React from 'react';
import { Text, View, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Colors } from '../constants/colors';

interface GradientTextProps {
  text: string;
  style?: TextStyle;
  containerStyle?: ViewStyle;
}

// Since expo-linear-gradient is not installed, we simulate with a blue-to-purple
// using text color cycling or solid brand color for gradient text illusion
export default function GradientText({ text, style, containerStyle }: GradientTextProps) {
  return (
    <View style={containerStyle}>
      <Text
        style={[
          styles.text,
          style,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: Colors.brand,
    fontWeight: '900',
  },
});
