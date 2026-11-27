import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditCard, Landmark, DollarSign } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { CustomButton } from '../components/CustomButton';
import { DeliveryFeeModal } from '../components/DeliveryFeeModal';
import { useOrderStore, calculateTotals } from '../store/useOrderStore';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  TYPOGRAPHY,
  formatCurrency,
} from '../theme/tokens';

interface CheckoutPaymentScreenProps {
  navigation: any;
}

export const CheckoutPaymentScreen: React.FC<CheckoutPaymentScreenProps> = ({
  navigation,
}) => {
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'Mainland' | 'Island'>('Mainland');

  const cart = useOrderStore((state) => state.cart);
  const paymentMethod = useOrderStore((state) => state.paymentMethod);
  const setPaymentMethod = useOrderStore((state) => state.setPaymentMethod);
  const deliveryMethod = useOrderStore((state) => state.deliveryMethod);
  const setDeliveryMethod = useOrderStore((state) => state.setDeliveryMethod);
  const placeOrder = useOrderStore((state) => state.placeOrder);

  const tierFee = selectedTier === 'Mainland' ? 1200 : 2400;

  const { total } = useMemo(
    () => calculateTotals(cart, deliveryMethod, tierFee),
    [cart, deliveryMethod, tierFee]
  );

  const handlePayPress = () => {
    if (deliveryMethod === 'Door delivery') {
      setFeeModalOpen(true);
    } else {
      completeOrder(0);
    }
  };

  const completeOrder = (deliveryFeeAmount: number) => {
    setFeeModalOpen(false);
    const newOrder = placeOrder(deliveryFeeAmount);
    if (newOrder) {
      Alert.alert(
        'Order Placed! 🎉',
        `Your order #${newOrder.orderId} from ${newOrder.restaurantName} is confirmed!`,
        [
          {
            text: 'View Orders',
            onPress: () => navigation.navigate('HistoryTab'),
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="Checkout" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollArea}
      >
        <Text style={styles.heading}>Payment</Text>

        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Payment method</Text>
        </View>

        <View style={[styles.card, SHADOWS.card]}>
          {/* Card option */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('Card')}
            style={styles.methodRow}
          >
            <View
              style={[
                styles.radioCircle,
                paymentMethod === 'Card' && styles.radioCircleActive,
              ]}
            >
              {paymentMethod === 'Card' && <View style={styles.radioDot} />}
            </View>

            <View style={[styles.iconBox, { backgroundColor: COLORS.cardOrange }]}>
              <CreditCard size={18} color="#FFF" />
            </View>

            <Text style={styles.methodText}>Card</Text>
          </TouchableOpacity>

          <View style={styles.line} />

          {/* Bank account option */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('Bank account')}
            style={styles.methodRow}
          >
            <View
              style={[
                styles.radioCircle,
                paymentMethod === 'Bank account' && styles.radioCircleActive,
              ]}
            >
              {paymentMethod === 'Bank account' && (
                <View style={styles.radioDot} />
              )}
            </View>

            <View style={[styles.iconBox, { backgroundColor: COLORS.bankPink }]}>
              <Landmark size={18} color="#FFF" />
            </View>

            <Text style={styles.methodText}>Bank account</Text>
          </TouchableOpacity>

          <View style={styles.line} />

          {/* Paypal option */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('Paypal')}
            style={styles.methodRow}
          >
            <View
              style={[
                styles.radioCircle,
                paymentMethod === 'Paypal' && styles.radioCircleActive,
              ]}
            >
              {paymentMethod === 'Paypal' && <View style={styles.radioDot} />}
            </View>

            <View style={[styles.iconBox, { backgroundColor: COLORS.paypalBlue }]}>
              <DollarSign size={18} color="#FFF" strokeWidth={2.5} />
            </View>

            <Text style={styles.methodText}>Paypal</Text>
          </TouchableOpacity>
        </View>

        {/* Delivery method options */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Delivery method.</Text>
        </View>

        <View style={[styles.card, SHADOWS.card]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDeliveryMethod('Door delivery')}
            style={styles.methodRow}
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
            <Text style={styles.methodText}>Door delivery</Text>
          </TouchableOpacity>

          <View style={styles.line} />

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDeliveryMethod('Pick up')}
            style={styles.methodRow}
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
            <Text style={styles.methodText}>Pick up</Text>
          </TouchableOpacity>
        </View>

        {/* Total price row */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalNumber}>{formatCurrency(total)}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <CustomButton
          title="Proceed to payment"
          size="lg"
          onPress={handlePayPress}
        />
      </View>

      <DeliveryFeeModal
        visible={feeModalOpen}
        selectedTier={selectedTier}
        onSelectTier={(tier) => setSelectedTier(tier)}
        onCancel={() => setFeeModalOpen(false)}
        onProceed={() => completeOrder(tierFee)}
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
  sectionTitleRow: {
    marginBottom: 14,
  },
  sectionTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginBottom: 28,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 14,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodText: {
    ...TYPOGRAPHY.bodyMedium,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  line: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 10,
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
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  totalLabel: {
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
