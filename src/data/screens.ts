export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.dheeraj77.mshop';

export const PACKAGE_ID = 'com.dheeraj77.mshop';

export const CONTACT_EMAIL = 'dheeraj77a@gmail.com';
export const CONTACT_PHONE = '6268361041';

export type ScreenCategory = 'customer' | 'seller';

export interface AppScreen {
  id: string;
  indexLabel: string;
  title: string;
  category: ScreenCategory;
  categoryLabel: string;
  caption: string;
  details: string;
  src: string;
  alt: string;
}

export const APP_SCREENS: AppScreen[] = [
  {
    id: 'nearby-stores',
    indexLabel: '01',
    title: 'Nearby Stores & Items',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Browse local grocery, kirana, vegetable, beauty care, and restaurant items from nearby stores with instant search and store filters.',
    details:
      'Shows active delivery address, store count, category sidebar, store filter tabs, item pricing, and quick ADD controls.',
    src: '/assets/aistudio/244050_aed694d4.jpeg',
    alt: 'MShop Android app All Nearby screen displaying items from local grocery and kirana stores with category navigation and search bar',
  },
  {
    id: 'delivery-location',
    indexLabel: '02',
    title: 'Confirm Delivery Location',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Switch between saved addresses, auto-detect GPS location, or drop a pin on Google Maps so only stores delivering to you appear.',
    details:
      'Bottom sheet selector featuring saved addresses, GPS auto-detection, and exact map pin placement.',
    src: '/assets/aistudio/244049_7e376fdf.jpeg',
    alt: 'MShop Android app Confirm Delivery Location sheet showing saved addresses, GPS auto-detect, and Google Maps pin picker',
  },
  {
    id: 'restaurants-dishes',
    indexLabel: '03',
    title: 'Restaurants & Popular Dishes',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Discover open nearby restaurants with free delivery availability, menu shortcuts, distance indicators, and one-tap dish ordering.',
    details:
      'Highlights open local eateries, filterable menus, dish imagery, distance in kilometers, and instant add buttons.',
    src: '/assets/aistudio/244052_95f3d82b.jpeg',
    alt: 'MShop Android app Restaurants Near You screen showing open local restaurants and popular dishes with prices',
  },
  {
    id: 'checkout-cod',
    indexLabel: '04',
    title: 'Checkout & Cash on Delivery',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Review delivery address, itemized cart quantities, and bilingual English/Hindi Cash on Delivery terms before placing an order.',
    details:
      'Includes address change controls, GPS or map re-selection, per-item removal, COD confirmation, and grand total.',
    src: '/assets/aistudio/244055_c27271e0.jpeg',
    alt: 'MShop Android app Checkout screen showing delivery address, order items, Cash on Delivery notice, and Place Order total',
  },
  {
    id: 'checkout-summary',
    indexLabel: '05',
    title: 'Order Review & Cart Summary',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Verify every grocery item, weight unit, delivery location, and rupee total on a single uncluttered checkout screen.',
    details:
      'Clear breakdown of item weights, individual prices, Cash on Delivery selection, and final order confirmation bar.',
    src: '/assets/aistudio/244055__1__c27271e0.jpeg',
    alt: 'MShop Android app checkout order summary with itemized dal groceries, delivery location options, and grand total',
  },
  {
    id: 'order-tracking',
    indexLabel: '06',
    title: 'Order Tracking & History',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Track every order across Pending, On the Way, and Completed tabs with itemized lists, delivery fees, and order timestamps.',
    details:
      'Displays unique order IDs, timestamps, per-item quantity descriptions, delivery fee line item, and total paid.',
    src: '/assets/aistudio/244053_c5422a18.jpeg',
    alt: 'MShop Android app My Orders screen with Pending, On the Way, and Completed tabs and itemized order cards',
  },
  {
    id: 'account-settings',
    indexLabel: '07',
    title: 'Account & App Settings',
    category: 'customer',
    categoryLabel: 'Customer App',
    caption:
      'Manage profile details, order history, a 4-step shopping guide, WhatsApp/call/email support, notifications, and biometric options.',
    details:
      'Central customer profile hub with quick access to personal info, direct support channels, and app sharing.',
    src: '/assets/aistudio/244054_27787c15.jpeg',
    alt: 'MShop Android app Account and Settings screen showing customer profile card and preferences list',
  },
  {
    id: 'seller-dashboard',
    indexLabel: '08',
    title: 'M-Shop Seller Dashboard',
    category: 'seller',
    categoryLabel: 'Seller Dashboard',
    caption:
      'Run a local store directly from Android with tiles for Pending Orders, Completed Orders, Products, Shop Settings, and Analytics.',
    details:
      'Color-coded merchant home screen organizing daily order fulfillment, inventory, store configuration, and profile controls.',
    src: '/assets/aistudio/244056_50e67c6a.jpeg',
    alt: 'M-Shop Android app Seller Dashboard displaying tiles for Pending Orders, Completed, Products, Shop Settings, Analytics, My Profile, and Lock Card',
  },
  {
    id: 'seller-lock-card',
    indexLabel: '09',
    title: 'Shop Security & Lock Card',
    category: 'seller',
    categoryLabel: 'Seller Dashboard',
    caption:
      'Protect sensitive Shop Settings and Analytics tiles with built-in Lock Card access control while staff handle daily orders.',
    details:
      'Active Lock Card indicator shields store settings, hours/location controls, and sales analytics from unauthorized edits.',
    src: '/assets/aistudio/244057_50e67c6a.jpeg',
    alt: 'M-Shop Dashboard showing active Lock Card protection on Shop Settings and Analytics cards',
  },
  {
    id: 'product-management',
    indexLabel: '10',
    title: 'Seller Product Management',
    category: 'seller',
    categoryLabel: 'Seller Dashboard',
    caption:
      'Search store inventory by product name, brand, or category, review pricing and unit stock, and add new products with one tap.',
    details:
      'Streamlined seller catalog screen with live search bar, per-unit pricing display, item menu, and floating Add Product action.',
    src: '/assets/aistudio/244058_ed49db9f.jpeg',
    alt: 'M-Shop Android app Your Products screen with catalog search bar, listed product card, and green Add Product button',
  },
];

export const APP_CAPABILITIES = [
  {
    index: '01',
    title: 'Nearby Local Stores',
    description:
      'Discover groceries, vegetables, kirana essentials, and restaurants that actively deliver to your confirmed map pin.',
  },
  {
    index: '02',
    title: 'Direct COD Checkout',
    description:
      'Review items, adjust your delivery location, and place local orders clearly with Cash on Delivery.',
  },
  {
    index: '03',
    title: 'Clear Order Tracking',
    description:
      'Follow every order from Pending to On the Way and Completed with full itemized receipts.',
  },
  {
    index: '04',
    title: 'Built-in M-Shop Seller Hub',
    description:
      'Store owners manage products, orders, shop settings, analytics, and Lock Card security inside the same app.',
  },
];
