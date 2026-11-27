import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Search, X } from 'lucide-react-native';
import { MOCK_MENU } from '../data/mockCatalog';
import { StaggeredFoodCard } from '../components/StaggeredFoodCard';
import { COLORS, RADIUS, TYPOGRAPHY } from '../theme/tokens';

interface SearchScreenProps {
  navigation: any;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  // filter dishes by search text
  const cleanQuery = searchText.toLowerCase().trim();
  const searchResults = !cleanQuery
    ? MOCK_MENU.slice(0, 6)
    : MOCK_MENU.filter((item) => {
        return (
          item.name.toLowerCase().includes(cleanQuery) ||
          item.category.toLowerCase().includes(cleanQuery) ||
          item.description.toLowerCase().includes(cleanQuery)
        );
      });

  // split into 2 columns for staggered view
  const leftItems = searchResults.filter((_, idx) => idx % 2 === 0);
  const rightItems = searchResults.filter((_, idx) => idx % 2 === 1);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        {/* Search Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <ChevronLeft size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={styles.searchBarWrapper}>
            <Search size={18} color={COLORS.textPrimary} />
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search"
              placeholderTextColor={COLORS.textPlaceholder}
              autoFocus
              style={styles.input}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <X size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {searchResults.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Search size={80} color={COLORS.textPlaceholder} strokeWidth={1.5} />
            </View>
            <Text style={styles.emptyTitle}>Item not found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching the item with{'\n'}a different keyword.
            </Text>
          </View>
        ) : (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.resultsCountText}>
              Found {searchResults.length} results
            </Text>

            {/* Staggered 2-column view */}
            <View style={styles.gridContainer}>
              <View style={styles.column}>
                {leftItems.map((item) => (
                  <StaggeredFoodCard
                    key={item.id}
                    item={item}
                    offsetY={0}
                    onPress={() =>
                      navigation.navigate('DishDetail', { dishId: item.id })
                    }
                  />
                ))}
              </View>

              <View style={styles.column}>
                {rightItems.map((item) => (
                  <StaggeredFoodCard
                    key={item.id}
                    item={item}
                    offsetY={35}
                    onPress={() =>
                      navigation.navigate('DishDetail', { dishId: item.id })
                    }
                  />
                ))}
              </View>
            </View>
          </ScrollView>
        )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 12,
  },
  backBtn: {
    padding: 4,
  },
  searchBarWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    padding: 0,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 16,
  },
  resultsCountText: {
    ...TYPOGRAPHY.h2,
    fontSize: 24,
    textAlign: 'center',
    color: COLORS.textPrimary,
    marginBottom: 8,
    fontWeight: '800',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  column: {
    width: '48%',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  emptyIconCircle: {
    marginBottom: 20,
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
  },
});
