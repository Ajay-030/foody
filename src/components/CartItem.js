import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1565298072138-9f095460846?auto=format&fit=crop&w=200&q=60';

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  const imageSource = item.image ? { uri: item.image } : { uri: FALLBACK_IMAGE };

  return (
    <View style={styles.card}>
      <Image source={imageSource} style={styles.image} resizeMode="cover" />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.price}>₹{(item.price * item.quantity).toFixed(0)}</Text>
        <Text style={styles.unitPrice}>₹{item.price} × {item.quantity}</Text>
      </View>

      <View style={styles.controls}>
        {/* Remove button (show only if qty = 1) */}
        <TouchableOpacity onPress={item.quantity === 1 ? onRemove : onDecrease} style={styles.qtyBtn}>
          <Ionicons
            name={item.quantity === 1 ? 'trash-outline' : 'remove'}
            size={16}
            color={item.quantity === 1 ? COLORS.danger : COLORS.text}
          />
        </TouchableOpacity>

        <Text style={styles.qtyText}>{item.quantity}</Text>

        <TouchableOpacity onPress={onIncrease} style={styles.qtyBtn}>
          <Ionicons name="add" size={16} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.cardLight,
  },
  info: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 3,
  },
  price: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    color: COLORS.primary,
  },
  unitPrice: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.muted,
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardLight,
    borderRadius: BORDER_RADIUS.full,
    padding: SPACING.xs,
    gap: SPACING.xs,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.text,
    minWidth: 20,
    textAlign: 'center',
  },
});
