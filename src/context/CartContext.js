// ─────────────────────────────────────────────────────────────────────────────
// CartContext — global cart state via Context API + useReducer
// ─────────────────────────────────────────────────────────────────────────────

import React, { createContext, useContext, useReducer, useMemo } from 'react';

const ADD_TO_CART    = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
const UPDATE_QUANTITY  = 'UPDATE_QUANTITY';
const CLEAR_CART       = 'CLEAR_CART';

const cartReducer = (state, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case UPDATE_QUANTITY: {
      const { id, delta } = action.payload;
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
          .filter((i) => i.quantity > 0),
      };
    }

    case CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;
  }
};

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const totalPrice = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [state.items]
  );

  const cartCount = useMemo(
    () => state.items.reduce((sum, i) => sum + i.quantity, 0),
    [state.items]
  );

  const addToCart    = (item) => dispatch({ type: ADD_TO_CART, payload: item });
  const removeFromCart = (id)  => dispatch({ type: REMOVE_FROM_CART, payload: id });
  const updateQuantity = (id, delta) =>
    dispatch({ type: UPDATE_QUANTITY, payload: { id, delta } });
  const clearCart = () => dispatch({ type: CLEAR_CART });

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalPrice,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
