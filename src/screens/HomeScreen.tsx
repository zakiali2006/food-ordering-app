import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerActions } from '@react-navigation/native';
import { Menu, ShoppingBag, Search, ArrowRight, ListOrdered } from 'lucide-react-native';
import { MOCK_MENU } from '../data/mockCatalog';
import { CategoryType } from '../types/models';
import { HomeFoodCard } from '../components/HomeFoodCard';
import { useOrderStore } from '../store/useOrderStore';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';

const categoriesList: CategoryType[] = ['Foods', 'Drinks', 'Snacks', 'Sauces'];

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('Foods');

  const cart = useOrderStore((state) => state.cart);
  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // filter items by chosen category
  const filteredDishes = MOCK_MENU.filter((item) => item.category === selectedCategory);

  const openFullMenu = () => {
    navigation.navigate('Menu', {
      restaurantId: 'rest-1',
      restaurantName: 'Bella Olonje Gourmet',
    });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.topBar}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={styles.headerBtn}
          >
            <Menu size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Cart')}
            style={styles.headerBtn}
          >
            <ShoppingBag size={24} color={COLORS.textMuted} />
            {totalCartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.badgeNumber}>{totalCartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollArea}
        >
          {/* Title */}
          <View style={styles.headingBox}>
            <Text style={styles.headingText}>Delicious{'\n'}food for you</Text>
          </View>

          {/* Search bar button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Search')}
            style={[styles.searchBox, SHADOWS.light]}
          >
            <Search size={20} color={COLORS.textPrimary} />
            <Text style={styles.searchPlaceholder}>Search</Text>
          </TouchableOpacity>

          {/* Category horizontal tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}
          >
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  activeOpacity={0.7}
                  onPress={() => setSelectedCategory(cat)}
                  style={styles.categoryItem}
                >
                  <Text style={[styles.categoryTitle, isSelected && styles.activeCategoryTitle]}>
                    {cat}
                  </Text>
                  {isSelected && <View style={styles.activeBar} />}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Section link to full menu */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeaderTitle}>Special Selection</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={openFullMenu}
              style={styles.seeMoreBtn}
            >
              <Text style={styles.seeMoreLink}>see more</Text>
              <ArrowRight size={14} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {/* Horizontal dishes list */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsRow}
          >
            {filteredDishes.map((dish) => (
              <HomeFoodCard
                key={dish.id}
                item={dish}
                onPress={() =>
                  navigation.navigate('DishDetail', {
                    dishId: dish.id,
                  })
                }
              />
            ))}
          </ScrollView>

          {/* Quick banner linking to Alphabetical SectionList Menu */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={openFullMenu}
            style={[styles.azBanner, SHADOWS.card]}
          >
            <View style={styles.azIconCircle}>
              <ListOrdered size={20} color={COLORS.primary} />
            </View>
            <View style={styles.azTextCol}>
              <Text style={styles.azTitle}>Browse Full Menu (A–Z)</Text>
              <Text style={styles.azSubtitle}>View all dishes sorted alphabetically with sticky headers</Text>
            </View>
            <ArrowRight size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerBtn: {
    padding: 6,
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeNumber: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
  },
  scrollArea: {
    paddingBottom: 40,
  },
  headingBox: {
    paddingHorizontal: 24,
    marginTop: 10,
    marginBottom: 20,
  },
  headingText: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    lineHeight: 40,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: RADIUS.pill,
    marginHorizontal: 24,
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  searchPlaceholder: {
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.textMuted,
    fontSize: 16,
  },
  tabsRow: {
    paddingHorizontal: 24,
    marginTop: 26,
    marginBottom: 10,
    gap: 28,
  },
  categoryItem: {
    paddingBottom: 10,
    position: 'relative',
    alignItems: 'center',
  },
  categoryTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  activeCategoryTitle: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  activeBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 1.5,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 18,
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  seeMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeMoreLink: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  cardsRow: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 10,
  },
  azBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    marginHorizontal: 24,
    marginTop: 10,
    padding: 16,
    gap: 14,
  },
  azIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primaryAlpha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  azTextCol: {
    flex: 1,
  },
  azTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  azSubtitle: {
    ...TYPOGRAPHY.caption,
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
