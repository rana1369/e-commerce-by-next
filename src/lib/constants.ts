export const APP_NAME = 'FreshCart';
export const APP_DESCRIPTION = 'Your one-stop destination for fresh groceries, organic produce, and household essentials delivered right to your doorstep.';

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CATEGORIES: '/categories',
  CATEGORY_DETAIL: (id: string) => `/categories/${id}`,
  BRANDS: '/brands',
  BRAND_DETAIL: (id: string) => `/brands/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  WISHLIST: '/wishlist',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  VERIFY_CODE: '/verify-code',
  ACCOUNT: '/account',
  ORDERS: '/account/orders',
  ORDER_DETAIL: (id: string) => `/account/orders/${id}`,
  ADDRESSES: '/account/addresses',
  PROFILE: '/account/profile',
} as const;

export const API_ENDPOINTS = {
  // Auth
  SIGNUP: '/api/v1/auth/signup',
  SIGNIN: '/api/v1/auth/signin',
  LOGOUT: '/api/v1/auth/logout',
  FORGOT_PASSWORD: '/api/v1/auth/forgotPasswords',
  VERIFY_RESET_CODE: '/api/v1/auth/verifyResetCode',
  RESET_PASSWORD: '/api/v1/auth/resetPassword',
  
  // Categories
  CATEGORIES: '/api/v1/categories',
  CATEGORY: (id: string) => `/api/v1/categories/${id}`,
  SUBCATEGORIES_OF_CATEGORY: (id: string) => `/api/v1/categories/${id}/subcategories`,
  
  // Subcategories
  SUBCATEGORIES: '/api/v1/subcategories',
  SUBCATEGORY: (id: string) => `/api/v1/subcategories/${id}`,
  
  // Brands
  BRANDS: '/api/v1/brands',
  BRAND: (id: string) => `/api/v1/brands/${id}`,
  
  // Products
  PRODUCTS: '/api/v1/products',
  PRODUCT: (id: string) => `/api/v1/products/${id}`,
  
  // Cart
  CART: '/api/v1/cart',
  CART_ITEM: (id: string) => `/api/v1/cart/${id}`,
  
  // Wishlist
  WISHLIST: '/api/v1/wishlist',
  WISHLIST_ITEM: (id: string) => `/api/v1/wishlist/${id}`,
  
  // Addresses
  ADDRESSES: '/api/v1/addresses',
  ADDRESS: (id: string) => `/api/v1/addresses/${id}`,
  
  // Orders
  ORDERS: '/api/v1/orders',
  ORDER: (id: string) => `/api/v1/orders/${id}`,
  USER_ORDERS: (userId: string) => `/api/v1/orders/user/${userId}`,
  CHECKOUT_SESSION: (cartId: string) => `/api/v1/orders/checkout-session/${cartId}`,
  CASH_ORDER: (cartId: string) => `/api/v1/orders/${cartId}`,
} as const;

export const QUERY_KEYS = {
  CATEGORIES: ['categories'],
  CATEGORY: (id: string) => ['category', id],
  SUBCATEGORIES: ['subcategories'],
  SUBCATEGORY: (id: string) => ['subcategory', id],
  BRANDS: ['brands'],
  BRAND: (id: string) => ['brand', id],
  PRODUCTS: ['products'],
  PRODUCT: (id: string) => ['product', id],
  CART: ['cart'],
  WISHLIST: ['wishlist'],
  ADDRESSES: ['addresses'],
  ADDRESS: (id: string) => ['address', id],
  ORDERS: ['orders'],
  ORDER: (id: string) => ['order', id],
  USER: ['user'],
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  LIMITS: [12, 24, 48],
} as const;

export const SORT_OPTIONS = [
  { value: '', label: 'Relevance' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-ratingsAverage', label: 'Highest Rated' },
  { value: '-sold', label: 'Best Selling' },
  { value: 'title', label: 'Name: A to Z' },
  { value: '-title', label: 'Name: Z to A' },
] as const;

export const RATINGS = [5, 4, 3, 2, 1] as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const ORDER_STATUS_COLORS = {
  pending: 'badge-warning',
  processing: 'badge-primary',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
} as const;
