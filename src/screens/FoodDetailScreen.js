// ─────────────────────────────────────────────────────────────────────────────
// FoodDetailScreen — item detail page with full image and add-to-cart CTA
// ─────────────────────────────────────────────────────────────────────────────
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Animated,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import { useCart } from '../context/CartContext';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, SHADOWS } from '../constants/theme';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1565298072138-9f095460846?auto=format&fit=crop&w=800&q=80';

const FoodDetailScreen = ({ route, navigation }) => {
  const { item } = route.params || {};
  const { addToCart, items } = useCart();
  const [qty, setQty] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  useEffect(() => {
    if (item) {
      const found = items.find((i) => i.id === item.id);
      setQty(found ? found.quantity : 0);
    }
  }, [items, item]);

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Item not found.</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backLink}>← Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const { name, description, price, image, tag, rating, cuisine, deliveryTime } = item;
  const imageUri = image || FALLBACK_IMAGE;

  const handleAdd = () => {
    addToCart(item);
    Toast.show({
      type: 'success',
      text1: '🛒 Added!',
      text2: name,
      visibilityTime: 1500,
      position: 'bottom',
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />

      {/* Hero image */}
      <ImageBackground
        source={{ uri: imageUri }}
        style={styles.hero}
        imageStyle={{ resizeMode: 'cover' }}
      >
        <View style={styles.heroOverlay}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={22} color={COLORS.white} />
          </TouchableOpacity>

          <View style={styles.heroMeta}>
            {!!tag && (
              <View style={styles.tagPill}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            )}
            <View style={styles.metaRow}>
              <Ionicons name="star" size={14} color={COLORS.warning} />
              <Text style={styles.metaText}>{(rating || 4.5).toFixed(1)}</Text>
              {!!deliveryTime && (
                <>
                  <View style={styles.dotSep} />
                  <Ionicons name="time-outline" size={13} color={COLORS.white} />
                  <Text style={styles.metaText}>{deliveryTime}</Text>
                </>
              )}
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* Content card */}
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1, marginRight: SPACING.sm }}>
              <Text style={styles.name}>{name}</Text>
              {!!cuisine && <Text style={styles.cuisine}>{cuisine}</Text>}
            </View>
            <View style={styles.priceBadge}>
              <Text style={styles.priceBadgeText}>₹{Number(price).toFixed(0)}</Text>
            </View>
          </View>

          <Text style={styles.description}>{description}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="flame-outline" size={20} color={COLORS.primary} />
              <Text style={styles.infoLabel}>Freshly Made</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="leaf-outline" size={20} color={COLORS.accent} />
              <Text style={styles.infoLabel}>Farm Fresh</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.secondary} />
              <Text style={styles.infoLabel}>Hygienic</Text>
            </View>
          </View>
        </ScrollView>

        {/* Qty + Add CTA */}
        <View style={styles.footer}>
          <View style={styles.priceBox}>
            <Text style={styles.footerLabel}>Total</Text>
            <Text style={styles.footerPrice}>₹{(price * Math.max(qty, 1)).toFixed(0)}</Text>
          </View>
          <TouchableOpacity style={styles.addCta} onPress={handleAdd} activeOpacity={0.85}>
            <Ionicons name="cart-outline" size={20} color={COLORS.white} />
            <Text style={styles.addCtaText}>
              {qty > 0 ? `Add More (${qty} in cart)` : 'Add to Cart'}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

export default FoodDetailScreen;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  hero: {
    height: 300,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.38)',
    padding: SPACING.md,
    paddingTop: Platform.OS === 'android' ? 48 : SPACING.md,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroMeta: {
    gap: SPACING.xs,
  },
  tagPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    color: COLORS.white,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  metaText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZE.sm,
  },
  dotSep: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  content: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xxl,
    borderTopRightRadius: BORDER_RADIUS.xxl,
    marginTop: -BORDER_RADIUS.xl,
    padding: SPACING.lg,
    paddingBottom: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  cuisine: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.subtext,
    marginTop: 3,
    textTransform: 'capitalize',
  },
  priceBadge: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    ...SHADOWS.small,
  },
  priceBadgeText: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    color: COLORS.text,
  },
  description: {
    fontSize: FONT_SIZE.md,
    color: COLORS.subtext,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  infoItem: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  infoLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.subtext,
    fontWeight: '600',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xl : SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: SPACING.sm,
  },
  priceBox: {},
  footerLabel: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.subtext,
  },
  footerPrice: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  addCta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    ...SHADOWS.glow,
  },
  addCtaText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZE.md,
  },
  errorBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  errorText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
  },
  backLink: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
});
