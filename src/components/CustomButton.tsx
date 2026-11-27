import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'white' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  style,
  textStyle,
  icon,
}) => {
  const isPrimary = variant === 'primary';
  const isWhite = variant === 'white';
  const isOutline = variant === 'outline';
  const isText = variant === 'text';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        styles[size],
        isPrimary && styles.primary,
        isWhite && styles.white,
        isOutline && styles.outline,
        isText && styles.textVariant,
        (isPrimary || isWhite) && SHADOWS.card,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={isPrimary ? COLORS.surface : COLORS.primary}
          size="small"
        />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.text,
              isPrimary && styles.primaryText,
              isWhite && styles.whiteText,
              isOutline && styles.outlineText,
              isText && styles.textVariantText,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sm: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    minHeight: 40,
  },
  md: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    minHeight: 52,
  },
  lg: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    minHeight: 64,
  },
  primary: {
    backgroundColor: COLORS.primary,
  },
  white: {
    backgroundColor: COLORS.surface,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  textVariant: {
    backgroundColor: 'transparent',
    paddingHorizontal: 8,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...TYPOGRAPHY.title,
    fontWeight: '700',
    textAlign: 'center',
  },
  primaryText: {
    color: COLORS.surface,
  },
  whiteText: {
    color: COLORS.primary,
  },
  outlineText: {
    color: COLORS.primary,
  },
  textVariantText: {
    color: COLORS.primary,
  },
});
