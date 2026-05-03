import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, BorderRadius, Typography } from '../styles/theme';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
}) {
  const variants = {
    primary: {
      backgroundColor: Colors.primary,
      textColor: Colors.white,
    },
    secondary: {
      backgroundColor: Colors.secondary,
      textColor: Colors.white,
    },
    outline: {
      backgroundColor: 'transparent',
      textColor: Colors.primary,
      borderWidth: 1,
      borderColor: Colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
      textColor: Colors.textPrimary,
    },
    danger: {
      backgroundColor: Colors.danger,
      textColor: Colors.white,
    },
    success: {
      backgroundColor: Colors.success,
      textColor: Colors.white,
    },
  };

  const sizes = {
    sm: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      fontSize: Typography.fontSize.sm,
    },
    md: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      fontSize: Typography.fontSize.md,
    },
    lg: {
      paddingVertical: 14,
      paddingHorizontal: 24,
      fontSize: Typography.fontSize.lg,
    },
  };

  const variantStyle = variants[variant];
  const sizeStyle = sizes[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderWidth: variantStyle.borderWidth || 0,
          borderColor: variantStyle.borderColor,
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.textColor} size="small" />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.buttonText,
              {
                color: variantStyle.textColor,
                fontSize: sizeStyle.fontSize,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    fontWeight: Typography.fontWeight.semibold,
  },
});
