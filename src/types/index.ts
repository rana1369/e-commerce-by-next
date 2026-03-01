import { z } from 'zod';

// Base API Response
export const ApiResponseSchema = z.object({
  statusMsg: z.string().optional(),
  message: z.string().optional(),
});

export const PaginationMetaSchema = z.object({
  currentPage: z.number(),
  limit: z.number().optional(),
  numberOfPages: z.number(),
  nextPage: z.number().optional(),
});

// Category
export const CategorySchema = z.object({
  _id: z.string(),
  name: z.string(),
  slug: z.string(),
  image: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const CategoriesResponseSchema = z.object({
  results: z.number(),
  metadata: PaginationMetaSchema.optional(),
  data: z.array(CategorySchema),
});

export const CategoryResponseSchema = z.object({
  data: CategorySchema,
});

// Subcategory
export const SubcategorySchema = z.object({
  _id: z.string(),
  name: z.string(),
  slug: z.string(),
  category: z.union([z.string(), CategorySchema]),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const SubcategoriesResponseSchema = z.object({
  results: z.number(),
  metadata: PaginationMetaSchema.optional(),
  data: z.array(SubcategorySchema),
});

// Brand
export const BrandSchema = z.object({
  _id: z.string(),
  name: z.string(),
  slug: z.string(),
  image: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const BrandsResponseSchema = z.object({
  results: z.number(),
  metadata: PaginationMetaSchema.optional(),
  data: z.array(BrandSchema),
});

export const BrandResponseSchema = z.object({
  data: BrandSchema,
});

// Product
export const ProductSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  quantity: z.number(),
  sold: z.number().optional(),
  price: z.number(),
  priceAfterDiscount: z.number().optional(),
  imageCover: z.string(),
  images: z.array(z.string()).optional(),
  category: CategorySchema.optional(),
  subcategory: z.array(SubcategorySchema).optional(),
  brand: BrandSchema.optional(),
  ratingsAverage: z.number().optional(),
  ratingsQuantity: z.number().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  id: z.string().optional(),
});

export const ProductsResponseSchema = z.object({
  results: z.number(),
  metadata: PaginationMetaSchema.optional(),
  data: z.array(ProductSchema),
});

export const ProductResponseSchema = z.object({
  data: ProductSchema,
});

// Cart
export const CartProductSchema = z.object({
  count: z.number(),
  _id: z.string(),
  product: ProductSchema,
  price: z.number(),
});

export const CartSchema = z.object({
  _id: z.string(),
  cartOwner: z.string(),
  products: z.array(CartProductSchema),
  totalCartPrice: z.number(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  __v: z.number().optional(),
});

export const CartResponseSchema = z.object({
  status: z.string(),
  numOfCartItems: z.number(),
  cartId: z.string().optional(),
  data: CartSchema,
});

export const AddToCartResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  numOfCartItems: z.number(),
  cartId: z.string().optional(),
  data: CartSchema,
});

export const ClearCartResponseSchema = z.object({
  message: z.string(),
});

// Wishlist
export const WishlistResponseSchema = z.object({
  status: z.string(),
  count: z.number(),
  data: z.array(ProductSchema),
});

export const AddToWishlistResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(z.string()),
});

export const RemoveFromWishlistResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(z.string()),
});

// Address
export const AddressSchema = z.object({
  _id: z.string().optional(),
  name: z.string(),
  details: z.string(),
  phone: z.string(),
  city: z.string(),
});

export const AddressesResponseSchema = z.object({
  status: z.string(),
  results: z.number().optional(),
  data: z.array(AddressSchema),
});

export const AddAddressResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(AddressSchema),
});

// User
export const UserSchema = z.object({
  _id: z.string().optional(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  role: z.enum(['user', 'admin']).optional(),
});

// Auth
export const SignUpRequestSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rePassword: z.string(),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, 'Invalid phone number'),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ['rePassword'],
});

export const SignInRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const ForgotPasswordRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const VerifyResetCodeRequestSchema = z.object({
  resetCode: z.string().length(6, 'Reset code must be 6 characters'),
});

export const ResetPasswordRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
});

export const AuthResponseSchema = z.object({
  message: z.string(),
  user: UserSchema.optional(),
  token: z.string().optional(),
});

export const ForgotPasswordResponseSchema = z.object({
  statusMsg: z.string(),
  message: z.string(),
});

export const VerifyResetCodeResponseSchema = z.object({
  status: z.string(),
});

export const ResetPasswordResponseSchema = z.object({
  token: z.string(),
});

// Order
export const OrderItemSchema = z.object({
  count: z.number(),
  _id: z.string(),
  product: ProductSchema,
  price: z.number(),
});

export const ShippingAddressSchema = z.object({
  details: z.string(),
  phone: z.string(),
  city: z.string(),
});

export const OrderSchema = z.object({
  _id: z.string(),
  user: UserSchema,
  cartItems: z.array(OrderItemSchema),
  shippingAddress: ShippingAddressSchema.optional(),
  taxPrice: z.number(),
  shippingPrice: z.number(),
  totalOrderPrice: z.number(),
  paymentMethodType: z.enum(['card', 'cash']),
  isPaid: z.boolean(),
  paidAt: z.string().optional(),
  isDelivered: z.boolean(),
  deliveredAt: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
  id: z.number().optional(),
});

export const OrdersResponseSchema = z.array(OrderSchema);

export const OrderResponseSchema = z.object({
  data: OrderSchema,
});

export const CreateCashOrderRequestSchema = z.object({
  shippingAddress: ShippingAddressSchema,
});

export const CreateCashOrderResponseSchema = z.object({
  status: z.string(),
  data: OrderSchema,
});

export const CheckoutSessionResponseSchema = z.object({
  status: z.string(),
  session: z.object({
    url: z.string(),
  }),
});

// Infer types from schemas
export type Category = z.infer<typeof CategorySchema>;
export type CategoriesResponse = z.infer<typeof CategoriesResponseSchema>;
export type CategoryResponse = z.infer<typeof CategoryResponseSchema>;

export type Subcategory = z.infer<typeof SubcategorySchema>;
export type SubcategoriesResponse = z.infer<typeof SubcategoriesResponseSchema>;

export type Brand = z.infer<typeof BrandSchema>;
export type BrandsResponse = z.infer<typeof BrandsResponseSchema>;
export type BrandResponse = z.infer<typeof BrandResponseSchema>;

export type Product = z.infer<typeof ProductSchema>;
export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;
export type ProductResponse = z.infer<typeof ProductResponseSchema>;

export type CartProduct = z.infer<typeof CartProductSchema>;
export type Cart = z.infer<typeof CartSchema>;
export type CartResponse = z.infer<typeof CartResponseSchema>;
export type AddToCartResponse = z.infer<typeof AddToCartResponseSchema>;

export type WishlistResponse = z.infer<typeof WishlistResponseSchema>;
export type AddToWishlistResponse = z.infer<typeof AddToWishlistResponseSchema>;
export type RemoveFromWishlistResponse = z.infer<typeof RemoveFromWishlistResponseSchema>;

export type Address = z.infer<typeof AddressSchema>;
export type AddressesResponse = z.infer<typeof AddressesResponseSchema>;

export type User = z.infer<typeof UserSchema>;
export type SignUpRequest = z.infer<typeof SignUpRequestSchema>;
export type SignInRequest = z.infer<typeof SignInRequestSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordRequestSchema>;
export type VerifyResetCodeRequest = z.infer<typeof VerifyResetCodeRequestSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>;
export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export type ShippingAddress = z.infer<typeof ShippingAddressSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type OrdersResponse = z.infer<typeof OrdersResponseSchema>;
export type CreateCashOrderRequest = z.infer<typeof CreateCashOrderRequestSchema>;

// Query params
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  keyword?: string;
  'category[in]'?: string;
  'brand[in]'?: string;
  'price[gte]'?: number;
  'price[lte]'?: number;
  'ratingsAverage[gte]'?: number;
}

export interface PaginationMeta {
  currentPage: number;
  numberOfPages: number;
  limit?: number;
  nextPage?: number;
}
