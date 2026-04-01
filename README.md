# Aforro Cart Flow - React Native Technical Assignment

## Overview
This project implements a complete Cart Flow for the Aforro grocery delivery app. It features a seamless journey from product discovery to order confirmation, built with React Native, TypeScript, and Zustand for state management.

## Key Features
- **Product Listing:** Grid-based product discovery with "Add to Cart" functionality and category-wise organization.
- **Cart Management:** Real-time quantity adjustments, item removal, and subtotal/delivery fee calculations.
- **Checkout Flow:** Mock address and payment selection with a final order summary.
- **Order Success:** Visual confirmation of placed orders.
- **Business Logic:** Automated total calculation with no hardcoded values.
- **Clean UI:** Modern, responsive design matching Figma specifications (spacing, typography, and brand colors).

## Tech Stack
- **React Native CLI:** Core framework.
- **TypeScript:** Type safety and better developer experience.
- **React Navigation:** Stack navigation for the app flow.
- **Zustand:** Lightweight and performant state management for the cart.
- **Lucide React Native:** Consistent and clean iconography.
- **React Native Safe Area Context:** Ensuring layout consistency across different device notches.

## Project Structure
```text
src/
├── assets/      # Static assets (images, fonts)
├── components/  # Reusable UI components (ProductCard, CartItem)
├── data/        # Mock product data and constants
├── navigation/  # Navigation configuration and RootNavigator
├── screens/     # Screen implementations (ProductList, Cart, Checkout, Success)
├── store/       # Zustand store for global state management
└── types/       # TypeScript interfaces and types
```

## Architecture
The project follows a modular and scalable architecture:
- **State Management:** A centralized `useCartStore` handles all cart-related logic, ensuring a single source of truth for items and totals.
- **Navigation:** A `RootNavigator` defines the flow, with typed navigation parameters for better reliability.
- **Components:** UI is broken down into atomic, reusable components to ensure consistency and maintainability.
- **Logic Separation:** Business logic (like total calculation) is kept within the store or utility functions, keeping components focused on rendering.

## Setup Instructions

### Prerequisites
- Node.js (>= 22.11.0)
- React Native Development Environment (Android Studio / Xcode)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. For iOS, install CocoaPods:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App
- **Android:**
  ```bash
  npm run android
  ```
- **iOS:**
  ```bash
  npm run ios
  ```

## Verification
- Run `npm run lint` to ensure code quality.
- Functional tests:
  - Add multiple products to the cart.
  - Modify quantities and verify totals update in real-time.
  - Complete the checkout flow and verify the order success state.
