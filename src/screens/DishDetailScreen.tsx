import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { MOCK_MENU } from '../data/mockCatalog';
import { HeaderBar } from '../components/HeaderBar';
import { CustomButton } from '../components/CustomButton';
import { useOrderStore } from '../store/useOrderStore';
import {
  COLORS,
  SHADOWS,
  TYPOGRAPHY,
  formatCurrency,
} from '../theme/tokens';

const screenWidth = Dimensions.get('window').width;

interface DishDetailScreenProps {
  route: any;
  navigation: any;
}

export const DishDetailScreen: React.FC<DishDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { dishId } = route.params;
  const item = MOCK_MENU.find((m) => m.id === dishId) || MOCK_MENU[0];

  const [activeDot, setActiveDot] = useState(0);

  const isFavorite = useOrderStore((state) => state.favorites.includes(item.id));
  const toggleFavorite = useOrderStore((state) => state.toggleFavorite);
  const addItem = useOrderStore((state) => state.addItem);
  const quantity = useOrderStore(
    (state) => state.cart.find((c) => c.item.id === item.id)?.quantity ?? 0
  );

  const handleAdd = () => {
    addItem(item, item.restaurantName);
    navigation.navigate('Cart');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => toggleFavorite(item.id)}
            style={styles.heartBtn}
          >
            <Heart
              size={24}
              color={isFavorite ? COLORS.primary : COLORS.textPrimary}
              fill={isFavorite ? COLORS.primary : 'transparent'}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollArea}
      >
        {/* Circular food dish display */}
        <View style={styles.imageBox}>
          <View style={[styles.imageWrap, SHADOWS.foodImage]}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          {/* Dots carousel indicator */}
          <View style={styles.dotsRow}>
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  activeDot === i && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.dishHeader}>
          <Text style={styles.dishName}>{item.name}</Text>
          <Text style={styles.dishPrice}>{formatCurrency(item.price)}</Text>
        </View>

        {/* Delivery info */}
        <View style={styles.infoBlock}>
          <Text style={styles.blockTitle}>Delivery info</Text>
          <Text style={styles.blockBody}>
            {item.deliveryInfo ||
              'Delivered between monday aug and thursday 20 from 8pm to 91:32 pm'}
          </Text>
        </View>

        {/* Return policy */}
        <View style={styles.infoBlock}>
          <Text style={styles.blockTitle}>Return policy</Text>
          <Text style={styles.blockBody}>
            {item.returnPolicy ||
              'All our foods are double checked before leaving our stores so by any case you found a broken food please contact our hotline immediately.'}
          </Text>
        </View>
      </ScrollView>

      {/* Add to cart bottom button */}
      <View style={styles.bottomArea}>
        <CustomButton
          title={quantity > 0 ? `Add more (${quantity})` : 'Add to cart'}
          size="lg"
          onPress={handleAdd}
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
  heartBtn: {
    padding: 6,
  },
  scrollArea: {
    paddingBottom: 24,
  },
  imageBox: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  imageWrap: {
    width: screenWidth * 0.62,
    height: screenWidth * 0.62,
    borderRadius: (screenWidth * 0.62) / 2,
    backgroundColor: COLORS.surfaceSecondary,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: (screenWidth * 0.62) / 2,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C4C4C4',
  },
  activeDot: {
    backgroundColor: COLORS.primary,
  },
  dishHeader: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginVertical: 18,
  },
  dishName: {
    ...TYPOGRAPHY.h2,
    fontSize: 26,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '800',
  },
  dishPrice: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
    color: COLORS.primary,
    fontWeight: '800',
  },
  infoBlock: {
    paddingHorizontal: 36,
    marginBottom: 20,
  },
  blockTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  blockBody: {
    ...TYPOGRAPHY.body,
    fontSize: 15,
    color: COLORS.textMuted,
    lineHeight: 22,
  },
  bottomArea: {
    paddingHorizontal: 36,
    paddingVertical: 16,
    backgroundColor: COLORS.background,
  },
});
