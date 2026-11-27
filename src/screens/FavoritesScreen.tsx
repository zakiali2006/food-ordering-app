import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { HeaderBar } from '../components/HeaderBar';
import { DishCard } from '../components/DishCard';
import { CustomButton } from '../components/CustomButton';
import { FloatingCartBar } from '../components/FloatingCartBar';
import { MOCK_MENU } from '../data/mockCatalog';
import { useOrderStore } from '../store/useOrderStore';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';

interface FavoritesScreenProps {
  navigation: any;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  navigation,
}) => {
  const favorites = useOrderStore((state) => state.favorites);
  const favoriteItems = MOCK_MENU.filter((m) => favorites.includes(m.id));

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <HeaderBar title="Favorites" onBack={() => navigation.goBack()} />

      {favoriteItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Heart size={90} color={COLORS.textPlaceholder} strokeWidth={1.4} />
          <Text style={styles.emptyTitle}>No favorites saved</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart icon on any dish to save it here for fast ordering!
          </Text>
          <CustomButton
            title="Explore dishes"
            size="lg"
            onPress={() => navigation.navigate('HomeTab')}
            style={styles.emptyBtn}
          />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listArea}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Your Liked Dishes</Text>
          {favoriteItems.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              restaurantName={item.restaurantName}
              onPress={() =>
                navigation.navigate('DishDetail', { dishId: item.id })
              }
            />
          ))}
        </ScrollView>
      )}

      <FloatingCartBar onPress={() => navigation.navigate('Cart')} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listArea: {
    paddingTop: 10,
    paddingBottom: 90,
  },
  heading: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginHorizontal: 16,
    marginBottom: 12,
    fontWeight: '800',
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
