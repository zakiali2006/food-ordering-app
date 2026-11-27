# Food Ordering Mobile App (Bella Olonje UI)

A food delivery mobile application built with **React Native**, **Expo**, **TypeScript**, and **Zustand**. 

Developed as part of my Full Stack React Native mobile application development certification and portfolio. The design is inspired by the Bella Olonje UI kit, featuring a clean orange-and-white theme, smooth tab and drawer navigation, offline network handling, and local state persistence.

---

## What this app does

- **Onboarding & Auth:** Welcome splash screen with tab toggle between Login and Sign-up.
- **Home Screen:** Browse dishes by category (Foods, Drinks, Snacks, Sauces) with horizontal food cards and search shortcut.
- **A–Z Alphabetical Menu (`SectionList`):** Full menu screen grouping dishes alphabetically with sticky section headers, item counts, and quick category filtering chips.
- **Search & Staggered View:** Real-time dish search displaying results in a 2-column layout with an empty state when nothing matches.
- **Dish Details:** Big dish preview, price, ingredients list, delivery information, and favorite toggle.
- **Cart & Quantity Controls:** Add/remove items with quantity steppers, swipe-to-delete indicators, and automatic subtotal/tax calculations.
- **Checkout Process:**
  - Delivery address details and method selection (Door Delivery vs. Pick Up).
  - Payment method choices (Card, Bank account, PayPal).
  - Delivery fee breakdown modal (Mainland vs. Island delivery rates).
- **Order History:** Past orders saved on device with date, order ID, items breakdown, and total.
- **Offline Detection:** Monitors network state using NetInfo and displays a friendly offline screen with a "Try again" button.
- **Side Drawer:** Custom navigation drawer with links to Profile, Orders, Offers, Privacy Policy, Security, and Sign Out.

---

## Tech Stack

- **Framework:** React Native with Expo (SDK 58)
- **Language:** TypeScript
- **Navigation:** React Navigation (Native Stack, Bottom Tabs, Drawer)
- **State Management:** Zustand with AsyncStorage for local persistence
- **Gestures:** React Native Gesture Handler & Reanimated
- **Icons:** Lucide React Native & React Native SVG
- **Network Check:** `@react-native-community/netinfo`

---

## Project Structure

```
food-ordering-app/
├── assets/                  # Icons and splash images
├── src/
│   ├── components/          # Reusable UI components (DishCard, HeaderBar, Modals, etc.)
│   ├── data/
│   │   └── mockCatalog.ts   # Catalog data with categories, dishes, and prices
│   ├── navigation/          # Stack, Bottom Tabs, and Drawer navigators
│   ├── screens/             # App screens (Home, Menu, Detail, Cart, Checkout, etc.)
│   ├── store/               # Zustand stores for auth, cart, and orders
│   ├── theme/
│   │   └── tokens.ts        # App colors, fonts, and spacing constants
│   ├── types/
│   │   └── models.ts        # TypeScript interfaces (MenuItem, CartItem, Order, User)
│   └── utils/
│       └── groupMenuByLetter.ts # Alphabetical A-Z grouping helper for SectionList
├── App.tsx                  # Root component
├── app.json                 # Expo config
├── package.json
└── tsconfig.json
```

---

## How to Run Locally

### Requirements
- Node.js (v18+ recommended)
- npm
- Expo Go app on your phone (or an Android emulator / web browser)

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/zakiali2006/food-ordering-app.git
   cd food-ordering-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run the app:
   - Press `a` to open on Android emulator or connected device.
   - Press `w` to open in browser.
   - Or scan the QR code with Expo Go on your mobile phone.

---

## Building the Release APK

To generate a standalone APK locally using Gradle:

```bash
# 1. Prebuild the native Android project
npx expo prebuild --platform android

# 2. Build release APK
cd android
./gradlew assembleRelease
```

The APK will be generated at:
`android/app/build/outputs/apk/release/app-release.apk`

---

## Developer Profile

- **Name:** Saiyyad Zaki Ali
- **Role:** Full Stack React Native Developer
- **Email:** zakiali2709@gmail.com
- **Contact:** +91 xxxxxx2529
- **Location:** Pimpri Chinchwad, Pune, Maharashtra, India
- **GitHub:** [zakiali2006](https://github.com/zakiali2006)

---

## License

This project is open-source and available under the MIT License.
