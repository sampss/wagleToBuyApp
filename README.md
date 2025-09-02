# 🛒 WagleToBuyApp

**WagleToBuyApp** is a modular, privacy-first shopping list app built with React Native. Designed for standalone use and future integration into the HomeManagerApp suite, it supports household coordination, UPC tracking, store-aware filtering, and respectful monetization.

---

## 🚀 Project Vision

WagleToBuyApp empowers users to manage shopping lists with precision and privacy. It supports shared household lists, private local-only modes, and intelligent item tracking—while remaining modular enough to plug into a larger home management ecosystem.

---

## 🧩 Architecture Overview

- **Modular Design**: Self-contained React Native module with clear entry points and shared contracts.
- **Plug-in Ready**: Built to integrate into HomeManagerApp alongside To-Do and Inventory modules.
- **Privacy-First**: Supports private lists stored locally, with optional sync for shared households.
- **Monetization Respect**: Banner ads shown only to unsubscribed users; subscriptions remove ads.

---

## 📁 File Structure
```
WagleToBuyApp/
├── 00_Docs/             # Project documentation (untracked)
├── 01_navigation/       # Navigation stack and route config
├── 02_modules/          # Feature modules (e.g. shoppingList)
├── 03_assets/           # Icons, images, fonts
├── 04_config/           # Environment flags, feature toggles
├── 05_shared/           # Reusable components, hooks, types
├────────────_components/   # 
├────────────_utils/        # 
├────────────_services/     # 
├── 06_database/         # Local DB models and migrations
├── 07_store/            # State management (Zustand or Redux)
└── README.md            # Project overview
```
---

## 🧭 Core Features

### 🛒 Shopping List
- Add/edit/delete items
- Private list mode (local-only)
- Shared household sync
- Store-aware filtering and shopping mode
- UPC tracking and price comparison
- Purchase history and re-add flow

### 👥 Household Integration
- Multi-user support with roles
- Real-time sync and conflict resolution
- Invite system via email or QR code

### ⚙️ Settings
- Theme toggle (light/dark)
- Notification preferences
- Privacy controls
- Subscription management

### 💰 Monetization
- Banner ads for unsubscribed users
- Subscription option to remove ads
- Respectful ad placement and suppression in private mode

---

## 🧩 Reusable Components

- `Header` – Title, store selector, sync status, mode toggle  
- `ItemCard` – Swipeable, expandable item display  
- `BannerAd` – Configurable ad container  
- `SubscriptionCard` – Upgrade prompt and status  
- `StoreDropdown`, `SyncStatusBadge`, `UPCScanner`, etc.

---

## 🛠️ Tech Stack

- **Frontend**: React Native (modular components)
- **Backend**: Firebase, Supabase, or custom Node.js API
- **Local DB**: SQLite or Realm
- **State**: Zustand or Redux
- **Billing**: Google Play Billing (for subscriptions)
- **Ads**: AdMob or similar provider

---

## 📦 Deployment Strategy

- **Standalone Release**: Published independently on Google Play
- **Future Integration**: Plug-in module for HomeManagerApp
- **Environment Flags**: Toggle between standalone and integrated modes

---

## 🧪 Testing & Feedback

- Closed testing support with feature flags
- Feedback module for iterative improvement
- Optional analytics for usage patterns and sync performance

---

## 📜 License

MIT License (or your preferred license)

---

## 🙌 Author

**Shawn Sampson**  
Modular app architect, privacy-focused systems thinker, and builder of user-first household tools.

---
