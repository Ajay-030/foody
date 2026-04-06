# 🔥 Firebase Setup Guide — Foody App

## Step 1: Create a Firebase Project
1. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Click **Add project** → Enter name `foody-app` → Continue
3. Disable Google Analytics (optional) → Create project

## Step 2: Add a Web App
1. Click the **`</>`** (Web) icon on the project overview page
2. Register app with nickname `foody-web`
3. Copy the `firebaseConfig` object shown — you'll need it next

## Step 3: Enable Firestore Database
1. In the left sidebar → **Firestore Database** → **Create database**
2. Select **Start in test mode** (allows read/write without auth)
3. Choose region closest to you → **Enable**

## Step 4: Paste Your Config
Open `src/firebase/firebaseConfig.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: 'AIzaSy...',           // ← your actual key
  authDomain: 'foody-app.firebaseapp.com',
  projectId: 'foody-app',
  storageBucket: 'foody-app.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abc123',
};
```

## Step 5: Add Menu Sample Data to Firestore

Go to **Firestore Database** → **Start collection** → Collection ID: `menu`

Add these documents (each is one menu item):

### Document 1 — Butter Chicken Bowl
```
id: (auto-generate)
name: "Butter Chicken Bowl"
description: "Creamy makhani gravy layered over saffron basmati rice."
price: 349
image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
tag: "Chef Special"
rating: 4.8
cuisine: "north"
category: "north"
deliveryTime: "25-30 min"
```

### Document 2 — Hyderabadi Dum Biryani
```
name: "Hyderabadi Dum Biryani"
description: "Fragrant basmati with saffron & mirchi ka salan."
price: 429
image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
tag: "Best Seller"
rating: 4.9
cuisine: "biryani"
category: "biryani"
deliveryTime: "35-40 min"
```

### Document 3 — Margherita Pizza
```
name: "Margherita Pizza"
description: "Charred crust, San Marzano tomatoes, fresh mozzarella & basil."
price: 399
image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
tag: "Veg Combo"
rating: 4.5
cuisine: "pizza"
category: "pizza"
deliveryTime: "30-35 min"
```

### Document 4 — Chocolate Lava Cake
```
name: "Chocolate Lava Cake"
description: "Warm dark chocolate cake with molten centre & vanilla ice cream."
price: 199
image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
tag: "Dessert"
rating: 4.9
cuisine: "dessert"
category: "dessert"
deliveryTime: "15-20 min"
```

> **Note:** Without Firebase config, the app still fully works with built-in mock data!

## Step 6: Firestore Security Rules (Test Mode)
For development, keep test mode rules (allow all read/write).
For production, update rules in Firestore → Rules tab:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /menu/{document} {
      allow read: if true;
    }
    match /orders/{document} {
      allow create: if true;
    }
  }
}
```

## Verification
After pasting config and restarting the app:
- Home screen shows your Firestore menu items
- "Place Order" saves to `orders` collection in Firestore
- Check **Firestore → orders** collection to see placed orders
