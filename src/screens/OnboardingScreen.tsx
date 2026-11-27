import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChefLogo } from '../components/ChefLogo';
import { CustomButton } from '../components/CustomButton';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';
import { useAuthStore } from '../store/useAuthStore';

const screenWidth = Dimensions.get('window').width;

interface OnboardingScreenProps {
  navigation: any;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  navigation,
}) => {
  const setOnboardingSeen = useAuthStore((state) => state.setOnboardingSeen);

  const handleStart = () => {
    setOnboardingSeen(true);
    navigation.replace('Auth');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* chef logo icon at top left */}
      <View style={styles.logoRow}>
        <ChefLogo size={48} showCircleBackground />
      </View>

      {/* main headline */}
      <View style={styles.textContainer}>
        <Text style={styles.heading}>Food for{'\n'}Everyone</Text>
      </View>

      {/* food banner image */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
          }}
          style={styles.foodImage}
          resizeMode="cover"
        />
        <View style={styles.overlay} />

        <View style={[styles.badge, styles.badgeLeft]}>
          <Text style={styles.badgeIcon}>🍔</Text>
        </View>
        <View style={[styles.badge, styles.badgeRight]}>
          <Text style={styles.badgeIcon}>🥗</Text>
        </View>
      </View>

      {/* start button */}
      <View style={styles.buttonContainer}>
        <CustomButton
          title="Get starteed"
          variant="white"
          size="lg"
          onPress={handleStart}
          textStyle={styles.btnText}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  logoRow: {
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  textContainer: {
    paddingTop: 10,
  },
  heading: {
    ...TYPOGRAPHY.h1,
    fontSize: 50,
    lineHeight: 56,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    position: 'relative',
  },
  foodImage: {
    width: screenWidth * 0.84,
    height: screenWidth * 0.84,
    borderRadius: (screenWidth * 0.84) / 2,
    borderWidth: 6,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(250, 74, 12, 0.15)',
    borderRadius: (screenWidth * 0.84) / 2,
  },
  badge: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  badgeLeft: {
    left: 10,
    bottom: 30,
  },
  badgeRight: {
    right: 15,
    top: 40,
  },
  badgeIcon: {
    fontSize: 28,
  },
  buttonContainer: {
    paddingBottom: 10,
  },
  btnText: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: '700',
  },
});
