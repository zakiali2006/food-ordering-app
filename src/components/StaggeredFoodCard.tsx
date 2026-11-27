import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MenuItem } from '../types/models';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY, formatCurrency } from '../theme/tokens';

const windowWidth = Dimensions.get('window').width;
const contentWidth = Math.min(windowWidth, 500);
const cardWidth = (contentWidth - 48 - 16) / 2;

interface StaggeredFoodCardProps {
  item: MenuItem;
  onPress: () => void;
  offsetY?: number;
}

export const StaggeredFoodCard: React.FC<StaggeredFoodCardProps> = ({
  item,
  onPress,
  offsetY = 0,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.container,
        { width: cardWidth, marginTop: offsetY + 40 },
      ]}
    >
      <View style={[styles.card, SHADOWS.card]}>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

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
  container: {
    paddingBottom: 15,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    paddingHorizontal: 14,
    paddingBottom: 22,
    paddingTop: 75, // Clears the 100px image (extends 65px down)
    alignItems: 'center',
    position: 'relative',
    minHeight: 205,
    justifyContent: 'space-between',
  },
  imageWrapper: {
    position: 'absolute',
    top: -35,
    alignSelf: 'center',
    zIndex: 10,
    ...SHADOWS.foodImage,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surfaceSecondary,
  },
  contentBox: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.title,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 20,
    minHeight: 40,
  },
  price: {
    ...TYPOGRAPHY.price,
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: '700',
    textAlign: 'center',
  },
});
