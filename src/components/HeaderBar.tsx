import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';

interface HeaderBarProps {
  title?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  transparent?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  onBack,
  rightAction,
  transparent = false,
}) => {
  return (
    <View style={[styles.container, transparent && styles.transparent]}>
      <View style={styles.leftContainer}>
        {onBack && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.backButton}
          >
            <ChevronLeft size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerContainer}>
        {title ? <Text style={styles.title}>{title}</Text> : null}
      </View>

      <View style={styles.rightContainer}>{rightAction || null}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: COLORS.background,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  leftContainer: {
    width: 44,
    alignItems: 'flex-start',
  },
  backButton: {
    padding: 6,
    marginLeft: -6,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  rightContainer: {
    width: 44,
    alignItems: 'flex-end',
  },
});
