// ─────────────────────────────────────────────────────────────────────────────
// OrderSummaryScreen — final review + Firestore write
// ─────────────────────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { placeOrder } from '../firebase/firestoreService';
import { useCart } from '../context/CartContext';
import {
  COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, SHADOWS,
} from '../constants/theme';

// Read-only row for each order item
const OrderRow = ({ item }) => (
  <View style={styles.orderRow}>
    <View style={{ flex: 1 }}>
      <Text style={styles.orderName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.orderQty}>x{item.quantity}</Text>
    </View>
    <Text style={styles.orderSubtotal}>₹{(item.price * item.quantity).toFixed(0)}</Text>
  </View>
);

const OrderSummaryScreen = ({ navigation }) => {
  const { items, totalPrice, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced]   = useState(false);
  const [orderId, setOrderId] = useState(null);

  const DELIVERY_FEE = totalPrice >= 300 ? 0 : 40;
  const TAXES = Math.round(totalPrice * 0.05);
  const GRAND_TOTAL = totalPrice + DELIVERY_FEE + TAXES;

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    try {
      setPlacing(true);
      const id = await placeOrder(items, GRAND_TOTAL);
      setOrderId(id);
      clearCart();
      setPlaced(true);
    } catch (err) {
      console.error('Order failed:', err);
      Alert.alert('Order Failed', 'Something went wrong. Please try again.', [
        { text: 'OK' },
      ]);
    } finally {
      setPlacing(false);
    }
  };

  // ── Success screen ────────────────────────────────────────────────────────
  if (placed) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.successContainer}>
          <View style={styles.successIconWrap}>
            <Ionicons name="checkmark-circle" size={90} color={COLORS.success} />
          </View>
          <Text style={styles.successTitle}>Order Placed! 🎉</Text>
          <Text style={styles.successSub}>
            Your order is confirmed and being prepared right now.
          </Text>
          {orderId && (
            <View style={styles.orderIdBox}>
              <Text style={styles.orderIdLabel}>Order ID</Text>
              <Text style={styles.orderIdValue}>{orderId.slice(0, 16)}...</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.backHomeBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Menu' })}
          >
            <Text style={styles.backHomeBtnText}>Back to Menu</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Summary screen ────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>📋 Your Order</Text>
            <Text style={styles.sectionSub}>
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </Text>
            <View style={styles.divider} />
          </View>
        }
        renderItem={({ item }) => <OrderRow item={item} />}
        ListFooterComponent={
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{totalPrice.toFixed(0)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={[styles.summaryValue, DELIVERY_FEE === 0 && styles.freeText]}>
                {DELIVERY_FEE === 0 ? 'FREE' : `₹${DELIVERY_FEE}`}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Taxes (5%)</Text>
              <Text style={styles.summaryValue}>₹{TAXES}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.grandLabel}>Grand Total</Text>
              <Text style={styles.grandValue}>₹{GRAND_TOTAL.toFixed(0)}</Text>
            </View>
          </View>
        }
      />

      {/* Place Order button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.placeBtn, placing && { opacity: 0.7 }]}
          activeOpacity={0.85}
          onPress={handlePlaceOrder}
          disabled={placing}
        >
          {placing ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Ionicons name="checkmark-circle-outline" size={22} color={COLORS.white} />
              <Text style={styles.placeBtnText}>Place Order</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OrderSummaryScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  listHeader: {
    paddingTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  sectionSub: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.muted,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  orderName: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.text,
  },
  orderQty: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.subtext,
    marginTop: 2,
  },
  orderSubtotal: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    color: COLORS.primary,
  },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    ...SHADOWS.medium,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZE.md,
    color: COLORS.subtext,
  },
  summaryValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  freeText: {
    color: COLORS.success,
    fontWeight: '700',
  },
  grandLabel: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    color: COLORS.text,
  },
  grandValue: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    color: COLORS.primary,
  },
  footer: {
    padding: SPACING.lg,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xl : SPACING.lg,
    backgroundColor: COLORS.card,
    borderTopLeftRadius: BORDER_RADIUS.xxl,
    borderTopRightRadius: BORDER_RADIUS.xxl,
    ...SHADOWS.large,
  },
  placeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  placeBtnText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // ── Success screen ─────────────────────────────────────────────────────────
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  successIconWrap: {
    marginBottom: SPACING.lg,
  },
  successTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  successSub: {
    fontSize: FONT_SIZE.md,
    color: COLORS.subtext,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  orderIdBox: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    width: '100%',
  },
  orderIdLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.muted,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  orderIdValue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }),
  },
  backHomeBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    ...SHADOWS.glow,
  },
  backHomeBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZE.md,
  },
});
