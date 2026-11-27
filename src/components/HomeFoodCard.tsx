import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MenuItem } from '../types/models';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY, formatCurrency } from '../theme/tokens';

// Fixed portrait card width matching Figma design
const CARD_WIDTH = 220;

interface HomeFoodCardProps {
  item: MenuItem;
  onPress: () => void;
}

export const HomeFoodCard: React.FC<HomeFoodCardProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.cardContainer}
    >
      <View style={[styles.card, SHADOWS.card]}>
        {/* Floating circular image positioned overlapping top border */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Dish Title & Price cleanly spaced BELOW the circular image */}
        <View style={styles.contentBox}>
          <Text style={styles.title} numberOfLines={2}>
            {item.name}
          </Text>

          <Text style={styles.price}>{formatCurrency(item.price)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    marginRight: 24,
    paddingTop: 55, // Extra room at top for floating circular image
    paddingBottom: 15,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl, // 30px rounded corners
    paddingHorizontal: 18,
    paddingBottom: 26,
    paddingTop: 85, // Clears the 130px image (which extends 85px down)
    alignItems: 'center',
    position: 'relative',
    minHeight: 250,
    justifyContent: 'space-between',
  },
  imageWrapper: {
    position: 'absolute',
    top: -45, // Half of the circle extends above card
    alignSelf: 'center',
    zIndex: 10,
    ...SHADOWS.foodImage,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.surfaceSecondary,
  },
  contentBox: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 22,
    minHeight: 44, // Guarantees consistent 2-line height
  },
  price: {
    ...TYPOGRAPHY.price,
    fontSize: 17,
    color: COLORS.primary,
    fontWeight: '700',
    textAlign: 'center',
  },
});
