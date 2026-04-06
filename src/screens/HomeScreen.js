// ─────────────────────────────────────────────────────────────────────────────
// HomeScreen — Swiggy/Zomato style food listing with Firebase + mock data fallback
// ─────────────────────────────────────────────────────────────────────────────

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  RefreshControl,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import { useCart } from '../context/CartContext';
import { subscribeToMenu } from '../firebase/firestoreService';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import HeroBanner from '../components/HeroBanner';
import CategoryChip from '../components/CategoryChip';

import {
  COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, SHADOWS,
} from '../constants/theme';
import {
  CATEGORIES, PROMO_BANNERS, MOCK_MENU_ITEMS,
} from '../constants/sampleData';

const HomeScreen = ({ navigation }) => {
  const { addToCart, cartCount } = useCart();

  const [menuItems, setMenuItems]   = useState([]);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch]         = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // ── Firestore subscription ────────────────────────────────────────────────
  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToMenu(
      (items) => {
        // Firebase returned data — use it
        setMenuItems(items.length ? items : MOCK_MENU_ITEMS);
        setLoading(false);
        setRefreshing(false);
      },
      () => {
        // Not configured or error — fall back to mock data silently
        setMenuItems(MOCK_MENU_ITEMS);
        setLoading(false);
        setRefreshing(false);
      }
    );
    return unsub;
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Re-subscribe triggers fresh data; if mock, just flip refreshing off
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  // ── Filtered list ─────────────────────────────────────────────────────────
  const filteredItems = useMemo(() => {
    let base = menuItems.length ? menuItems : MOCK_MENU_ITEMS;
    if (activeCategory !== 'all') {
      base = base.filter(
        (i) =>
          (i.category || i.cuisine || '')
            .toLowerCase()
            .includes(activeCategory.toLowerCase())
      );
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      base = base.filter(
        (i) =>
          i.name?.toLowerCase().includes(q) ||
          i.description?.toLowerCase().includes(q)
      );
    }
    return base;
  }, [menuItems, activeCategory, search]);

  // ── Add to cart ───────────────────────────────────────────────────────────
  const handleAddToCart = useCallback(
    (item) => {
      addToCart(item);
      Toast.show({
        type: 'success',
        text1: '🛒 Added to cart!',
        text2: item.name,
        visibilityTime: 1800,
        position: 'bottom',
      });
    },
    [addToCart]
  );

  // ── Render header (above FlatList) ────────────────────────────────────────
  const renderHeader = () => (
    <View>
      {/* ── Top bar ───────────────────────────────────────────── */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <Ionicons name="restaurant" size={26} color={COLORS.primary} />
          <View style={styles.brandText}>
            <Text style={styles.appName}>Foody</Text>
            <Text style={styles.tagline}>Hungry today?</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.cartIconBtn}
          onPress={() => navigation.navigate('Cart')}
          activeOpacity={0.8}
        >
          <Ionicons name="cart-outline" size={24} color={COLORS.text} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Search ─────────────────────────────────────────────── */}
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search restaurants, dishes..."
      />

      {/* ── Hero banner ─────────────────────────────────────────── */}
      <HeroBanner items={PROMO_BANNERS} />

      {/* ── Category chips ──────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
      </View>
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <CategoryChip
            category={item}
            isActive={item.id === activeCategory}
            onPress={() => setActiveCategory(item.id)}
          />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipList}
      />

      {/* ── Section title ───────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {activeCategory === 'all' ? 'All Dishes' : ''}
        </Text>
        <Text style={styles.sectionCount}>{filteredItems.length} items</Text>
      </View>
    </View>
  );

  if (loading) return <LoadingSpinner message="Fetching menu..." />;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {filteredItems.length === 0 ? (
        <>
          {renderHeader()}
          <EmptyState
            icon="search-outline"
            title="No dishes found"
            subtitle="Try a different category or search term."
          />
        </>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          }
          ListHeaderComponent={renderHeader}
          ListFooterComponent={<View style={{ height: 100 }} />}
          renderItem={({ item }) => (
            <FoodCard
              item={item}
              onAddToCart={handleAddToCart}
              onPress={() => navigation.navigate('FoodDetail', { item })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  brandText: {
    marginLeft: SPACING.xs,
  },
  appName: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.subtext,
  },
  cartIconBtn: {
    position: 'relative',
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    color: COLORS.text,
  },
  sectionCount: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.muted,
    fontWeight: '600',
  },
  chipList: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
  },
  row: {
    justifyContent: 'space-between',
  },
});
