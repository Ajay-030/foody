// ─────────────────────────────────────────────────────────────────────────────
// Firestore Service — all database read/write operations
// ─────────────────────────────────────────────────────────────────────────────

import {
  collection,
  onSnapshot,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, FIREBASE_CONFIGURED } from './firebaseConfig';

/**
 * Subscribe to the "menu" collection in real-time.
 * Returns an unsubscribe function — call it in useEffect cleanup.
 * If Firebase is not configured, calls onError immediately so the caller
 * can fall back to mock data without crashing.
 */
export const subscribeToMenu = (onData, onError) => {
  if (!FIREBASE_CONFIGURED) {
    if (onError) onError(new Error('Firebase not configured — using mock data'));
    return () => {}; // no-op unsubscribe
  }

  try {
    const menuRef = collection(db, 'menu');
    const q = query(menuRef, orderBy('name'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        onData(items);
      },
      (error) => {
        console.warn('Firestore menu error:', error.message);
        if (onError) onError(error);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn('Failed to subscribe to menu:', err.message);
    if (onError) onError(err);
    return () => {};
  }
};

/**
 * Write a placed order to the "orders" collection.
 * Returns the new document ID (string).
 */
export const placeOrder = async (items, total) => {
  if (!FIREBASE_CONFIGURED) {
    // Simulate a successful order with a fake ID
    return `mock-order-${Date.now()}`;
  }

  const ordersRef = collection(db, 'orders');
  const docRef = await addDoc(ordersRef, {
    items: items.map(({ id, name, price, quantity }) => ({
      id,
      name,
      price,
      quantity,
    })),
    total,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};
