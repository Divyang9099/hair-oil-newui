# Frontend Architecture — Industry-Level Structure

## Directory Map

```
src/
│
├── services/                    # ✅ Centralized HTTP layer
│   ├── axiosInstance.ts         # Single Axios instance (base URL, headers)
│   └── interceptors.ts          # JWT injection + 401 auto-logout
│
├── features/                    # ✅ Feature-based modules (core of the architecture)
│   ├── auth/
│   │   ├── api.ts               # Auth API calls (login, register, verifyOtp, me, updateProfile)
│   │   ├── store.ts             # Zustand auth store (persisted, interceptors initialized here)
│   │   └── index.ts             # Public barrel export
│   │
│   ├── products/
│   │   ├── api.ts               # Products API (getAll, getById, getFeatured) + typed filters
│   │   └── index.ts             # Public barrel export
│   │
│   ├── cart/
│   │   ├── api.ts               # Cart API (get, add, update, remove, clear, merge)
│   │   ├── store.ts             # Zustand cart store (optimistic updates + backend sync)
│   │   └── index.ts             # Public barrel export
│   │
│   ├── orders/
│   │   ├── api.ts               # Orders API (create, getAll, getById, cancel) + typed payload
│   │   └── index.ts             # Public barrel export
│   │
│   └── admin/
│       ├── api.ts               # Admin API (products, orders, coupons, admins)
│       └── index.ts             # Public barrel export
│
├── layouts/                     # ✅ Route guard wrappers
│   ├── ProtectedRoute.tsx       # Redirects to /login if not authenticated
│   └── AdminRoute.tsx           # Redirects if not admin role
│
├── hooks/                       # ✅ Reusable custom hooks
│   ├── useAuth.ts               # Auth actions (handleLogin, handleLogout)
│   ├── useDebounce.ts           # Debounce value (for search inputs)
│   └── useLocalStorage.ts       # Type-safe localStorage hook
│
├── utils/                       # ✅ Pure utility functions
│   ├── constants.ts             # ROUTES, QUERY_KEYS, PRODUCT_CATEGORIES, SORT_OPTIONS
│   ├── formatters.ts            # formatPrice, formatDate, truncate, getProductImage
│   └── validators.ts            # validateEmail, validatePassword, validateOtp, etc.
│
├── components/                  # ✅ Shared UI components (unchanged)
│   ├── layout/                  # Navbar, Footer
│   ├── product/                 # ProductCard
│   └── ui/                      # Button, etc.
│
├── pages/                       # ✅ Thin page components (UI only, no business logic)
│   ├── Home.tsx
│   ├── Shop.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── OrderHistory.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── VerifyOtp.tsx
│   ├── Wishlist.tsx
│   ├── OurStory.tsx
│   ├── Ingredients.tsx
│   └── admin/Dashboard.tsx
│
├── store/                       # ⚠️ LEGACY SHIMS (re-export from features/)
│   ├── authStore.ts             # → re-exports from features/auth/store
│   ├── cartStore.ts             # → re-exports from features/cart/store
│   └── wishlistStore.ts         # (unchanged, local only)
│
├── api/                         # ⚠️ LEGACY SHIMS (re-export from services/)
│   └── index.ts                 # → re-exports from services/axiosInstance
│
├── types/                       # ✅ Global TypeScript interfaces
├── routes.tsx                   # ✅ Lazy-loaded routes + ProtectedRoute guards
├── App.tsx                      # ✅ Root layout (QueryClient, Navbar, Footer, Toaster)
└── main.tsx                     # ✅ Entry point
```

## Key Principles Applied

1. **Feature-based architecture** — each feature owns its API + state
2. **Single Axios instance** — all HTTP goes through `services/axiosInstance.ts`
3. **Interceptors centralized** — JWT injection + 401 auto-logout in one place
4. **Protected routes** — `ProtectedRoute` and `AdminRoute` guard sensitive pages
5. **Lazy loading** — non-critical pages are code-split for faster initial load
6. **Typed API layer** — all API functions have TypeScript interfaces
7. **Pure utilities** — formatters and validators have zero side effects
8. **Centralized constants** — ROUTES, QUERY_KEYS defined once, used everywhere
9. **Optimistic UI** — cart updates instantly, reverts on API failure
10. **No business logic in components** — pages only call hooks/API, never raw logic

## Import Convention

```typescript
// ✅ Correct — import from feature barrel
import { authApi, useAuthStore } from '@/features/auth';
import { productsApi } from '@/features/products';
import { useCartStore } from '@/features/cart';

// ✅ Correct — import constants/utils
import { ROUTES, QUERY_KEYS } from '@/utils/constants';
import { formatPrice } from '@/utils/formatters';

// ⚠️ Legacy (still works via shims, but migrate when touching those files)
import { useAuthStore } from '@/store/authStore';
```
