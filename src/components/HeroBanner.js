import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, SHADOWS } from '../constants/theme';

const { width: SCREEN_W } = Dimensions.get('window');
const BANNER_W = SCREEN_W - SPACING.md * 2;

const PromoBanner = ({ item }) => (
  <View style={[styles.banner, { width: BANNER_W }]}>
    <Image source={{ uri: item.image }} style={styles.bannerImage} resizeMode="cover" />
    <LinearGradient
      colors={[...item.gradient.map((c) => c + 'CC'), item.gradient[1] + 'EE']}
      style={styles.bannerOverlay}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    />
    <View style={styles.bannerContent}>
      <View style={styles.badgePill}>
        <Text style={styles.badgeText}>{item.badge}</Text>
      </View>
      <Text style={styles.bannerTitle}>{item.title}</Text>
      <Text style={styles.bannerSub}>{item.subtitle}</Text>
    </View>
  </View>
);

const HeroBanner = ({ items }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % items.length;
        scrollRef.current?.scrollTo({ x: next * BANNER_W, animated: true });
        return next;
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled={false}
        snapToInterval={BANNER_W + SPACING.sm}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / (BANNER_W + SPACING.sm));
          setActiveIdx(idx);
        }}
      >
        {items.map((item) => (
          <PromoBanner key={item.id} item={item} />
        ))}
      </Animated.ScrollView>

      {/* Dots */}
      <View style={styles.dots}>
        {items.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIdx && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
};

export default HeroBanner;

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  banner: {
    height: 160,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.75,
  },
  bannerContent: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'flex-end',
  },
  badgePill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    marginBottom: SPACING.xs,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    color: COLORS.black,
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    color: COLORS.white,
  },
  bannerSub: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.sm,
    gap: SPACING.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.muted,
  },
  dotActive: {
    width: 18,
    backgroundColor: COLORS.primary,
  },
});
