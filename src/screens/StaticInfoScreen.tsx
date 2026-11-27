import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShieldCheck, Lock } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';

interface StaticInfoScreenProps {
  route: any;
  navigation: any;
}

export const StaticInfoScreen: React.FC<StaticInfoScreenProps> = ({
  route,
  navigation,
}) => {
  const type = route.params?.type || 'privacy';
  const isPrivacy = type === 'privacy';

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar
        title={isPrivacy ? 'Privacy Policy' : 'Security'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerIcon}>
          {isPrivacy ? (
            <ShieldCheck size={48} color={COLORS.primary} />
          ) : (
            <Lock size={48} color={COLORS.primary} />
          )}
        </View>

        <Text style={styles.title}>
          {isPrivacy ? 'Bella Olonje Privacy Terms' : 'Account & Data Security'}
        </Text>

        <View style={[styles.card, SHADOWS.card]}>
          <Text style={styles.paragraph}>
            {isPrivacy
              ? 'At Bella Olonje, your privacy is of paramount importance to us. We store your delivery address, past orders, and contact details strictly on your local device and encrypted storage to guarantee a fast and seamless ordering experience.'
              : 'Our payment integrations utilize end-to-end PCI-DSS compliant channels. Your credit card tokens and bank transfer identifiers are never exposed or stored in plain text.'}
          </Text>

          <Text style={styles.paragraph}>
            {isPrivacy
              ? 'We never share your personal information with unverified third parties. You have total control over updating or clearing your delivery address and preferences at any time.'
              : 'Our automated fraud prevention monitors every transaction in real time to ensure safe and dependable deliveries for you and your loved ones.'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 40,
  },
  headerIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '800',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: 24,
  },
  paragraph: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: 16,
  },
});
