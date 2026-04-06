// Root App entry point
// Order: GestureHandler → CartProvider → Navigation → Toast

import 'react-native-gesture-handler'; // MUST be first import

import React from 'react';
import Toast from 'react-native-toast-message';

import { CartProvider } from './src/context/CartContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <CartProvider>
      <AppNavigator />
      {/* Toast must be the last child so it renders above everything */}
      <Toast />
    </CartProvider>
  );
}
