import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';
import { CustomButton } from './CustomButton';

interface NoInternetViewProps {
  onRetry?: () => void;
}

export const NoInternetView: React.FC<NoInternetViewProps> = ({ onRetry }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <WifiOff size={84} color={COLORS.textPlaceholder} strokeWidth={1.5} />
      </View>

      <Text style={styles.title}>No internet Connection</Text>

      <Text style={styles.subtitle}>
        Your internet connection is currently{'\n'}not available please check or
        try again.
      </Text>

      {onRetry && (
        <CustomButton
          title="Try again"
          size="lg"
          onPress={onRetry}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    marginBottom: 24,
    opacity: 0.8,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 36,
  },
  button: {
    width: '100%',
    maxWidth: 280,
  },
});
