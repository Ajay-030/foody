import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1565298072138-9f095460846?auto=format&fit=crop&w=400&q=80';

const FoodCard = ({ item, onPress, onAddToCart }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const [added, setAdded] = useState(false);

  const pressIn  = () => Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  const pressOut = () => Animated.spring(scaleAnim, { toValue: 1,    useNativeDriver: true }).start();

  const handleAdd = useCallback(() => {
    setAdded(true);
    onAddToCart?.(item);
    setTimeout(() => setAdded(false), 1500);
  }, [item, onAddToCart]);

  const imageSource = item.image
    ? { uri: item.image }
    : { uri: FALLBACK_IMAGE };

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={onPress}
        style={styles.card}
      >
        {/* ── Image ─────────────────────────────────────────────── */}
        <View style={styles.imageWrap}>
          <Image source={imageSource} style={styles.image} resizeMode="cover" />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.imageGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />
          {/* Cuisine badge */}
          <View style={styles.cuisineBadge}>
            <Text style={styles.cuisineText} numberOfLines={1}>
              {item.cuisine || 'Food'}
            </Text>
          </View>
          {/* Price tag */}
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>₹{item.price}</Text>
          </View>
        </View>

        {/* ── Content ───────────────────────────────────────────── */}
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>

          {/* Rating row */}
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color={COLORS.warning} />
            <Text style={styles.ratingText}>{(item.rating || 4.5).toFixed(1)}</Text>
            {!!item.deliveryTime && (
              <View style={styles.dot} />
            )}
            {!!item.deliveryTime && (
              <Text style={styles.deliveryText}>{item.deliveryTime}</Text>
            )}
          </View>

          {/* Tag + Add button row */}
          {!!item.tag && (
            <View style={styles.tagChip}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>
          )}

          {/* Add to cart button */}
          <TouchableOpacity
            style={[styles.addBtn, added && styles.addBtnAdded]}
            onPress={handleAdd}
            activeOpacity={0.8}
          >
            <Ionicons
              name={added ? 'checkmark' : 'add'}
              size={18}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default FoodCard;

const styles = StyleSheet.create({
  wrapper: {
    width: '48%',
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  imageWrap: {
    height: 140,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
  },
  cuisineBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.glass,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    maxWidth: '60%',
  },
  cuisineText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.white,
    fontWeight: '600',
  },
  priceTag: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.sm,
    ...SHADOWS.small,
  },
  priceText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.white,
    fontWeight: '700',
  },
  content: {
    padding: SPACING.sm,
    paddingBottom: SPACING.md,
    position: 'relative',
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  description: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.subtext,
    lineHeight: 16,
    marginBottom: SPACING.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  ratingText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.text,
    fontWeight: '700',
    marginLeft: 3,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 999,
    backgroundColor: COLORS.muted,
    marginHorizontal: SPACING.xs,
  },
  deliveryText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.muted,
  },
  tagChip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(249,115,22,0.15)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(249,115,22,0.3)',
    marginBottom: SPACING.xs,
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: '700',
  },
  addBtn: {
    position: 'absolute',
    bottom: SPACING.sm,
    right: SPACING.sm,
    width: 34,
    height: 34,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  addBtnAdded: {
    backgroundColor: COLORS.success,
  },
});
