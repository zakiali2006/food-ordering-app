import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, X, UtensilsCrossed } from 'lucide-react-native';
import { MOCK_MENU } from '../data/mockCatalog';
import { groupMenuAlphabetically } from '../utils/groupMenuByLetter';
import { DishCard } from '../components/DishCard';
import { FloatingCartBar } from '../components/FloatingCartBar';
import { HeaderBar } from '../components/HeaderBar';
import { CategoryType } from '../types/models';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/tokens';

const filterCategories: ('All' | CategoryType)[] = [
  'All',
  'Foods',
  'Drinks',
  'Snacks',
  'Sauces',
];

interface MenuScreenProps {
  route: any;
  navigation: any;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({ route, navigation }) => {
  const restaurantName = route.params?.restaurantName || 'Bella Olonje Gourmet';
  const restaurantId = route.params?.restaurantId || 'rest-1';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CategoryType>('All');

  // filter dishes by restaurant, category, and search keyword, then group A-Z
  const sections = useMemo(() => {
    let list = MOCK_MENU.filter((m) =>
      restaurantId ? m.restaurantId === restaurantId : true
    );

    if (selectedCategory !== 'All') {
      list = list.filter((dish) => dish.category === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (dish) =>
          dish.name.toLowerCase().includes(q) ||
          dish.description.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q)
      );
    }

    return groupMenuAlphabetically(list);
  }, [restaurantId, selectedCategory, search]);

  const totalDishesCount = useMemo(() => {
    return sections.reduce((sum, sec) => sum + sec.data.length, 0);
  }, [sections]);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <HeaderBar
          title="Full Menu (A–Z)"
          onBack={() => navigation.goBack()}
        />

        {/* Search input with live filter */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchBox}>
            <Search size={18} color={COLORS.textMuted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search dishes by name or category..."
              placeholderTextColor={COLORS.textPlaceholder}
              style={styles.input}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <X size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Category filter chips */}
        <View style={styles.chipsWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {filterCategories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  activeOpacity={0.75}
                  onPress={() => setSelectedCategory(cat)}
                  style={[styles.chip, isActive && styles.activeChip]}
                >
                  <Text style={[styles.chipText, isActive && styles.activeChipText]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* SectionList with Sticky A-Z Letter Headers */}
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          stickySectionHeadersEnabled={true}
          contentContainerStyle={styles.listArea}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeaderBanner}>
              <View style={styles.bannerRow}>
                <UtensilsCrossed size={16} color={COLORS.primary} />
                <Text style={styles.bannerTitle}>
                  Alphabetical A–Z Index • {totalDishesCount} dishes
                </Text>
              </View>
              <Text style={styles.bannerSubtitle}>
                Grouped alphabetically for fast navigation
              </Text>
            </View>
          }
          renderSectionHeader={({ section: { title, data } }) => (
            <View style={styles.sectionHeader}>
              <View style={styles.letterBadge}>
                <Text style={styles.letterText}>{title}</Text>
              </View>
              <Text style={styles.sectionCountText}>
                {data.length} {data.length === 1 ? 'dish' : 'dishes'}
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <DishCard
              item={item}
              restaurantName={restaurantName}
              onPress={() =>
                navigation.navigate('DishDetail', { dishId: item.id })
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No dishes found</Text>
              <Text style={styles.emptySubtitle}>
                Try clearing your search or selecting "All"
              </Text>
            </View>
          }
        />

        <FloatingCartBar onPress={() => navigation.navigate('Cart')} />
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
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    padding: 0,
  },
  chipsWrapper: {
    paddingBottom: 8,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceSecondary,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  activeChipText: {
    color: '#FFF',
    fontWeight: '700',
  },
  listHeaderBanner: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 4,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bannerTitle: {
    ...TYPOGRAPHY.captionMedium,
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '700',
  },
  bannerSubtitle: {
    ...TYPOGRAPHY.caption,
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  listArea: {
    paddingBottom: 110,
  },
  sectionHeader: {
    backgroundColor: '#ECECEC',
    paddingVertical: 6,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  letterBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  sectionCountText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyBox: {
    paddingTop: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
});
