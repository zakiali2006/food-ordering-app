import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Tag } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';

interface OffersScreenProps {
  navigation: any;
}

export const OffersScreen: React.FC<OffersScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="My offers" onBack={() => navigation.goBack()} />

      <View style={styles.centerContent}>
        <View style={styles.iconCircle}>
          <Tag size={64} color={COLORS.textPlaceholder} strokeWidth={1.5} />
        </View>
        <Text style={styles.title}>ohh snap! No offers yet</Text>
        <Text style={styles.subtitle}>
          Bella doesn't have any offers{'\n'}yet please check again.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  iconCircle: {
    marginBottom: 24,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 26,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    fontWeight: '800',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
