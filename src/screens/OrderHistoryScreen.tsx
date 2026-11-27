import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, CheckCircle } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { CustomButton } from '../components/CustomButton';
import { useOrderStore } from '../store/useOrderStore';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  TYPOGRAPHY,
  formatCurrency,
} from '../theme/tokens';

interface OrderHistoryScreenProps {
  navigation: any;
}

export const OrderHistoryScreen: React.FC<OrderHistoryScreenProps> = ({
  navigation,
}) => {
  const orders = useOrderStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <SafeAreaView edges={['top']} style={styles.container}>
        <HeaderBar title="History" onBack={() => navigation.goBack()} />

        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconBox}>
            <Calendar
              size={90}
              color={COLORS.textPlaceholder}
              strokeWidth={1.4}
            />
          </View>
          <Text style={styles.emptyTitle}>No history yet</Text>
          <Text style={styles.emptySubtitle}>
            Hit the orange button down{'\n'}below to Create an order
          </Text>

          <CustomButton
            title="Start ordering"
            size="lg"
            onPress={() => navigation.navigate('HomeTab')}
            style={styles.emptyBtn}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="History" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={styles.listArea}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Past Orders</Text>

        {orders.map((order) => (
          <View key={order.orderId} style={[styles.orderCard, SHADOWS.card]}>
            <View style={styles.orderTopRow}>
              <View>
                <Text style={styles.restaurantName}>
                  {order.restaurantName}
                </Text>
                <Text style={styles.orderDate}>{order.placedAt}</Text>
              </View>

              <View style={styles.statusPill}>
                <CheckCircle size={14} color={COLORS.success} />
                <Text style={styles.statusLabel}>{order.status}</Text>
              </View>
            </View>

            <View style={styles.line} />

            {/* list of items in the order */}
            <View style={styles.itemsList}>
              {order.items.map((cartItem) => (
                <View key={cartItem.item.id} style={styles.itemRow}>
                  <Text style={styles.qtyText}>
                    {cartItem.quantity}x
                  </Text>
                  <Text style={styles.dishTitle} numberOfLines={1}>
                    {cartItem.item.name}
                  </Text>
                  <Text style={styles.dishAmount}>
                    {formatCurrency(cartItem.item.price * cartItem.quantity)}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.line} />

            <View style={styles.orderBottomRow}>
              <Text style={styles.orderIdText}>{order.orderId}</Text>
              <View style={styles.totalBox}>
                <Text style={styles.totalLabel}>Total: </Text>
                <Text style={styles.totalVal}>
                  {formatCurrency(order.totalAmount)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listArea: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 36,
  },
  heading: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginBottom: 16,
    fontWeight: '800',
  },
  orderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: 20,
    marginBottom: 18,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  restaurantName: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  orderDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(39, 174, 96, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  statusLabel: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '700',
  },
  line: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 12,
  },
  itemsList: {
    gap: 6,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyText: {
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.primary,
    fontWeight: '700',
    width: 28,
  },
  dishTitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 10,
  },
  dishAmount: {
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  orderBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderIdText: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.textMuted,
  },
  totalBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalLabel: {
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.textMuted,
  },
  totalVal: {
    ...TYPOGRAPHY.title,
    color: COLORS.primary,
    fontWeight: '800',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  emptyIconBox: {
    marginBottom: 24,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 36,
  },
  emptyBtn: {
    width: '100%',
    maxWidth: 280,
  },
});
