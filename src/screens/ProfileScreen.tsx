import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { CustomButton } from '../components/CustomButton';
import { AddressModal } from '../components/AddressModal';
import { useAuthStore } from '../store/useAuthStore';
import { useOrderStore } from '../store/useOrderStore';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';

interface ProfileScreenProps {
  navigation: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const deliveryAddress = useOrderStore((state) => state.deliveryAddress);
  const setDeliveryAddress = useOrderStore((state) => state.setDeliveryAddress);

  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = () => {
    Alert.alert('Profile Saved', 'Your personal details have been updated successfully.');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="My profile" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollArea}
      >
        <Text style={styles.title}>Information</Text>

        {/* Profile Card */}
        <View style={[styles.profileBox, SHADOWS.card]}>
          <View style={styles.topRow}>
            <Image
              source={{ uri: user.avatarUrl }}
              style={styles.avatar}
            />
            <View style={styles.userInfoCol}>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
              <Text style={styles.phone}>{deliveryAddress.phoneNumber}</Text>
              <Text style={styles.address} numberOfLines={2}>
                {deliveryAddress.addressLine}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setModalOpen(true)}
              style={styles.changeBtn}
            >
              <Text style={styles.changeText}>change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu list */}
        <View style={[styles.menuBox, SHADOWS.card]}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('HistoryTab')}
            style={styles.menuRow}
          >
            <Text style={styles.menuLabel}>Orders</Text>
            <ChevronRight size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={styles.line} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => Alert.alert('Pending reviews', 'You have no pending reviews at this time.')}
            style={styles.menuRow}
          >
            <Text style={styles.menuLabel}>Pending reviews</Text>
            <ChevronRight size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={styles.line} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert(
                'FAQ',
                '1. How long does delivery take? 20-35 mins.\n2. Payment options? Card, Bank Transfer, PayPal.'
              )
            }
            style={styles.menuRow}
          >
            <Text style={styles.menuLabel}>Faq</Text>
            <ChevronRight size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={styles.line} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert('Help & Support', 'Reach our hotline at +234 901 103 9271 or support@bellaolonje.com')
            }
            style={styles.menuRow}
          >
            <Text style={styles.menuLabel}>Help</Text>
            <ChevronRight size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <CustomButton title="Update" size="lg" onPress={handleSave} />
      </View>

      <AddressModal
        visible={modalOpen}
        initialAddress={deliveryAddress}
        onClose={() => setModalOpen(false)}
        onSave={(updated) => {
          setDeliveryAddress(updated);
          updateProfile({
            name: updated.fullName,
            phone: updated.phoneNumber,
            address: updated.addressLine,
          });
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollArea: {
    paddingHorizontal: 28,
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 20,
    color: COLORS.textPrimary,
    marginBottom: 14,
    fontWeight: '700',
  },
  profileBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: 18,
    marginBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.surfaceSecondary,
  },
  userInfoCol: {
    flex: 1,
    marginLeft: 14,
    marginRight: 6,
  },
  name: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  email: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  phone: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  address: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    lineHeight: 16,
  },
  changeBtn: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  changeText: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.primary,
  },
  menuBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 20,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
  },
  menuLabel: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.borderLight,
  },
  bottomArea: {
    paddingHorizontal: 36,
    paddingVertical: 18,
    backgroundColor: COLORS.background,
  },
});
