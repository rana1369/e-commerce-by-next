# FreshCart - E-commerce Web Application

A modern, production-ready e-commerce web application built with Next.js 14+, TypeScript, and Tailwind CSS. Features a complete shopping experience including product browsing, cart management, checkout, and user authentication.

## Features

- **Product Catalog**: Browse products with filtering, sorting, search, and pagination
- **Categories & Brands**: Organized product browsing by category and brand
- **Shopping Cart**: Add, update, and remove items with real-time updates
- **Wishlist**: Save favorite products for later
- **User Authentication**: Sign up, sign in, password reset flow
- **Checkout**: Complete checkout with shipping address and payment options
- **Order History**: View past orders and order details
- **Account Management**: Manage profile, addresses, and settings
- **Responsive Design**: Mobile-first design that works on all devices
- **Dark Mode Support**: Built-in theme support via next-themes

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: 
  - React Query (TanStack Query) for server state
  - Zustand for UI state
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register, etc.)
│   ├── account/           # User account pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── products/          # Product listing and details
│   └── ...
├── components/            # Reusable UI components
│   ├── layout/           # Header, Footer
│   ├── product/          # Product cards, grids
│   └── ui/               # Base UI components
├── features/             # Feature-based modules
│   ├── auth/             # Authentication hooks
│   ├── cart/             # Cart & wishlist hooks
│   ├── checkout/         # Checkout hooks
│   ├── orders/           # Orders hooks
│   ├── products/         # Products, categories, brands hooks
│   └── account/          # Account management hooks
├── services/             # API service layer
├── store/                # Zustand stores
├── types/                # TypeScript types & Zod schemas
├── lib/                  # Utilities and providers
└── styles/               # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd e-commerce
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your API base URL:
```env
NEXT_PUBLIC_API_BASE_URL=https://ecommerce.routemisr.com
NEXT_PUBLIC_DEFAULT_LANG=en
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## API Configuration

This app connects to the Route E-commerce API. The API supports:

- **Auth**: Sign up, sign in, password reset
- **Products**: Listing with filters, pagination, search
- **Categories**: Browse products by category
- **Brands**: Browse products by brand
- **Cart**: Server-side cart management
- **Wishlist**: Save favorite products
- **Addresses**: Manage delivery addresses
- **Orders**: Place orders and view history

### API Base URL

Set in `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=https://ecommerce.routemisr.com
```

## Authentication

The app uses JWT-based authentication:
- Token is stored in HTTP-only cookies
- Protected routes are guarded via middleware
- 401 responses trigger automatic logout

## Key Features Implementation

### Server State (React Query)
- Automatic caching and background refetching
- Optimistic updates for cart operations
- Query invalidation on mutations

### UI State (Zustand)
- Mobile menu state
- Cart drawer state
- Auth user snapshot

### Form Validation (Zod)
- Type-safe form validation
- Real-time error messages
- Schema-based validation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and formatting
5. Submit a pull request

## License

MIT License
