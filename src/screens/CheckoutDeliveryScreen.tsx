import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { CustomButton } from '../components/CustomButton';
import { AddressModal } from '../components/AddressModal';
import { useOrderStore, calculateTotals } from '../store/useOrderStore';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  TYPOGRAPHY,
  formatCurrency,
} from '../theme/tokens';

interface CheckoutDeliveryScreenProps {
  navigation: any;
}

export const CheckoutDeliveryScreen: React.FC<CheckoutDeliveryScreenProps> = ({
  navigation,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const cart = useOrderStore((state) => state.cart);
  const deliveryAddress = useOrderStore((state) => state.deliveryAddress);
  const setDeliveryAddress = useOrderStore((state) => state.setDeliveryAddress);
  const deliveryMethod = useOrderStore((state) => state.deliveryMethod);
  const setDeliveryMethod = useOrderStore((state) => state.setDeliveryMethod);

  const { total } = useMemo(
    () => calculateTotals(cart, deliveryMethod),
    [cart, deliveryMethod]
  );

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="Checkout" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollArea}
      >
        <Text style={styles.heading}>Delivery</Text>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionHeaderTitle}>Address details</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setModalOpen(true)}
          >
            <Text style={styles.changeLink}>change</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, SHADOWS.card]}>
          <Text style={styles.cardTitle}>{deliveryAddress.fullName}</Text>
          <View style={styles.line} />
          <Text style={styles.cardText}>{deliveryAddress.addressLine}</Text>
          <View style={styles.line} />
          <Text style={styles.cardText}>{deliveryAddress.phoneNumber}</Text>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionHeaderTitle}>Delivery method.</Text>
        </View>

        <View style={[styles.card, SHADOWS.card]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDeliveryMethod('Door delivery')}
            style={styles.optionRow}
          >
            <View
              style={[
                styles.radioCircle,
                deliveryMethod === 'Door delivery' && styles.radioCircleActive,
              ]}
            >
              {deliveryMethod === 'Door delivery' && (
                <View style={styles.radioDot} />
              )}
            </View>
            <Text style={styles.optionText}>Door delivery</Text>
          </TouchableOpacity>

          <View style={styles.line} />

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDeliveryMethod('Pick up')}
            style={styles.optionRow}
          >
            <View
              style={[
                styles.radioCircle,
                deliveryMethod === 'Pick up' && styles.radioCircleActive,
              ]}
            >
              {deliveryMethod === 'Pick up' && (
                <View style={styles.radioDot} />
              )}
            </View>
            <Text style={styles.optionText}>Pick up</Text>
          </TouchableOpacity>
        </View>

        {/* Total amount row */}
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalNumber}>{formatCurrency(total)}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <CustomButton
          title="Proceed to payment"
          size="lg"
          onPress={() => navigation.navigate('CheckoutPayment')}
        />
      </View>

      <AddressModal
        visible={modalOpen}
        initialAddress={deliveryAddress}
        onClose={() => setModalOpen(false)}
        onSave={(newAddr) => setDeliveryAddress(newAddr)}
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
    paddingHorizontal: 36,
    paddingTop: 10,
    paddingBottom: 20,
  },
  heading: {
    ...TYPOGRAPHY.h1,
    fontSize: 32,
    color: COLORS.textPrimary,
    marginBottom: 28,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionHeaderTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  changeLink: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.primary,
    fontSize: 14,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    paddingHorizontal: 24,
    paddingVertical: 18,
    marginBottom: 28,
  },
  cardTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 10,
  },
  cardText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 14,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    ...TYPOGRAPHY.bodyMedium,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  totalText: {
    ...TYPOGRAPHY.title,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  totalNumber: {
    ...TYPOGRAPHY.h2,
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  bottomArea: {
    paddingHorizontal: 36,
    paddingVertical: 18,
    backgroundColor: COLORS.background,
  },
});
