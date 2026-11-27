import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Minus,
  Plus,
  Trash2,
  Heart,
  ShoppingBag,
  HandMetal,
} from 'lucide-react-native';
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

interface CartScreenProps {
  navigation: any;
}

export const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const cart = useOrderStore((state) => state.cart);
  const addItem = useOrderStore((state) => state.addItem);
  const decrementItem = useOrderStore((state) => state.decrementItem);
  const removeItem = useOrderStore((state) => state.removeItem);
  const toggleFavorite = useOrderStore((state) => state.toggleFavorite);
  const favorites = useOrderStore((state) => state.favorites);

  if (cart.length === 0) {
    return (
      <SafeAreaView edges={['top']} style={styles.container}>
        <HeaderBar title="Cart" onBack={() => navigation.goBack()} />

        <View style={styles.emptyContainer}>
          <ShoppingBag
            size={90}
            color={COLORS.textPlaceholder}
            strokeWidth={1.5}
          />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Explore our delicious dishes and{'\n'}add your favorites!
          </Text>

          <CustomButton
            title="Start ordering"
            size="lg"
            onPress={() => navigation.navigate('Home')}
            style={styles.emptyBtn}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="Cart" onBack={() => navigation.goBack()} />

      <View style={styles.hintRow}>
        <HandMetal size={16} color={COLORS.textMuted} />
        <Text style={styles.hintText}>swipe on an item to delete</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.listArea}
        showsVerticalScrollIndicator={false}
      >
        {cart.map(({ item, quantity }) => (
          <View key={item.id} style={styles.cartCardWrap}>
            <View style={[styles.cartCard, SHADOWS.card]}>
              <Image source={{ uri: item.image }} style={styles.thumb} />

              <View style={styles.itemTextCol}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.price}>
                  {formatCurrency(item.price)}
                </Text>
              </View>

              <View style={styles.stepperPill}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => decrementItem(item.id)}
                  style={styles.stepBtn}
                >
                  <Minus size={13} color="#FFF" strokeWidth={3} />
                </TouchableOpacity>

                <Text style={styles.countText}>{quantity}</Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => addItem(item)}
                  style={styles.stepBtn}
                >
                  <Plus size={13} color="#FFF" strokeWidth={3} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick delete / favorite buttons */}
            <View style={styles.sideActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => toggleFavorite(item.id)}
                style={styles.circleActionBtn}
              >
                <Heart
                  size={16}
                  color="#FFF"
                  fill={favorites.includes(item.id) ? '#FFF' : 'transparent'}
                />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => removeItem(item.id)}
                style={styles.circleActionBtn}
              >
                <Trash2 size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Complete Order button */}
      <View style={styles.footer}>
        <CustomButton
          title="Complete order"
          size="lg"
          onPress={() => navigation.navigate('CheckoutDelivery')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
  },
  hintText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontSize: 12,
  },
  listArea: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    paddingTop: 6,
  },
  cartCardWrap: {
    marginBottom: 16,
  },
  cartCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 14,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.surfaceSecondary,
  },
  itemTextCol: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  price: {
    ...TYPOGRAPHY.price,
    fontSize: 15,
    color: COLORS.primary,
  },
  stepperPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 8,
  },
  stepBtn: {
    padding: 4,
  },
  countText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 13,
    minWidth: 16,
    textAlign: 'center',
  },
  sideActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
    marginRight: 6,
  },
  circleActionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DF2C2C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DF2C2C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  footer: {
    paddingHorizontal: 36,
    paddingVertical: 18,
    backgroundColor: COLORS.background,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  emptyBtn: {
    width: '100%',
    maxWidth: 280,
  },
});
