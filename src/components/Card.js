import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Shadows } from '../styles/theme';

export default function Card({ 
  children, 
  style, 
  onPress,
  elevation = 2,
  padding = 'md',
  borderRadius = 'lg',
  backgroundColor = Colors.surface,
}) {
  const paddingValues = {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
  };

  const borderRadiusValues = {
    sm: BorderRadius.sm,
    md: BorderRadius.md,
    lg: BorderRadius.lg,
    xl: BorderRadius.xl,
  };

  const shadowStyles = {
    0: {},
    1: Shadows.xs,
    2: Shadows.small,
    3: Shadows.medium,
    4: Shadows.large,
  };

  const cardStyle = [
    styles.card,
    {
      backgroundColor,
      padding: paddingValues[padding],
      borderRadius: borderRadiusValues[borderRadius],
    },
    shadowStyles[elevation],
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyle}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // Base card styles
  },
});
