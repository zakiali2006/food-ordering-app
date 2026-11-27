import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { MenuItem } from '../types/models';
import { useOrderStore } from '../store/useOrderStore';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  TYPOGRAPHY,
  formatCurrency,
} from '../theme/tokens';

interface DishCardProps {
  item: MenuItem;
  restaurantName?: string;
  onPress?: () => void;
}

export const DishCard: React.FC<DishCardProps> = React.memo(
  ({ item, restaurantName, onPress }) => {
    // get quantity for this specific dish
    const quantity = useOrderStore(
      (state) => state.cart.find((c) => c.item.id === item.id)?.quantity ?? 0
    );
    const addItem = useOrderStore((state) => state.addItem);
    const decrementItem = useOrderStore((state) => state.decrementItem);

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[styles.container, SHADOWS.card]}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.infoContainer}>
          <View style={styles.headerRow}>
            <View
              style={[
                styles.vegBadge,
                { borderColor: item.isVeg ? COLORS.success : COLORS.danger },
              ]}
            >
              <View
                style={[
                  styles.vegDot,
                  { backgroundColor: item.isVeg ? COLORS.success : COLORS.danger },
                ]}
              />
            </View>
            <Text style={styles.title} numberOfLines={1}>
              {item.name}
            </Text>
          </View>

          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.footerRow}>
            <Text style={styles.price}>{formatCurrency(item.price)}</Text>

            {quantity > 0 ? (
              <View style={styles.stepperContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => decrementItem(item.id)}
                  style={styles.stepperButton}
                >
                  <Minus size={14} color="#FFF" strokeWidth={3} />
                </TouchableOpacity>

                <Text style={styles.quantityText}>{quantity}</Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => addItem(item, restaurantName)}
                  style={styles.stepperButton}
                >
                  <Plus size={14} color="#FFF" strokeWidth={3} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => addItem(item, restaurantName)}
                style={styles.addButton}
              >
                <Text style={styles.addButtonText}>ADD</Text>
                <Plus size={14} color={COLORS.primary} strokeWidth={2.5} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 7,
    alignItems: 'center',
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceSecondary,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vegBadge: {
    width: 14,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
  },
  description: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 4,
    marginBottom: 8,
    lineHeight: 18,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    ...TYPOGRAPHY.price,
    fontSize: 15,
    color: COLORS.primary,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primaryAlpha,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  addButtonText: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.primary,
    fontWeight: '700',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 10,
  },
  stepperButton: {
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    ...TYPOGRAPHY.captionMedium,
    color: '#FFF',
    fontWeight: '700',
    minWidth: 16,
    textAlign: 'center',
  },
});
