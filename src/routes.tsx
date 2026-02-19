/**
 * routes.tsx — App routing configuration.
 * Uses lazy loading for code splitting on non-critical routes.
 * Protected routes require user authentication.
 * Admin routes require admin authentication (separate token).
 */
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import App from './App';
import ProtectedRoute from './layouts/ProtectedRoute';
import AdminRoute from './layouts/AdminRoute';

// Eagerly loaded (critical path)
// Eagerly loaded (critical path)
import Home from './pages/Home';

// Lazy loaded (non-critical)
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const VerifyOtp = lazy(() => import('./pages/VerifyOtp'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderHistory = lazy(() => import('./pages/OrderHistory'));
const Profile = lazy(() => import('./pages/Profile'));
const OurStory = lazy(() => import('./pages/OurStory'));
const Ingredients = lazy(() => import('./pages/Ingredients'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/products/Products'));
const AdminCategories = lazy(() => import('./pages/admin/categories/Categories'));
const AdminOrders = lazy(() => import('./pages/admin/orders/Orders'));
const AdminCoupons = lazy(() => import('./pages/admin/coupons/Coupons'));
const AdminRequests = lazy(() => import('./pages/admin/requests/Requests'));
const AdminLogin = lazy(() => import('./pages/admin/Login'));

// New Info Pages
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Shipping = lazy(() => import('./pages/Shipping'));
const Returns = lazy(() => import('./pages/Returns'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading fallback
const PageLoader = () => (
    <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-heritage-gold" />
    </div>
);

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            // ─── Public routes ─────────────────────────────────────────────
            { index: true, element: <Home /> },
            { path: 'shop', element: <Suspense fallback={<PageLoader />}><Shop /></Suspense> },
            { path: 'product/:id', element: <Suspense fallback={<PageLoader />}><ProductDetail /></Suspense> },
            { path: 'our-story', element: <Suspense fallback={<PageLoader />}><OurStory /></Suspense> },
            { path: 'ingredients', element: <Suspense fallback={<PageLoader />}><Ingredients /></Suspense> },

            // ─── Auth routes ───────────────────────────────────────────────
            { path: 'login', element: <Suspense fallback={<PageLoader />}><Login /></Suspense> },
            { path: 'register', element: <Suspense fallback={<PageLoader />}><Register /></Suspense> },
            { path: 'verify-otp', element: <Suspense fallback={<PageLoader />}><VerifyOtp /></Suspense> },
            { path: 'forgot-password', element: <Suspense fallback={<PageLoader />}><ForgotPassword /></Suspense> },
            { path: 'reset-password', element: <Suspense fallback={<PageLoader />}><ResetPassword /></Suspense> },

            // ─── Info & Policy Routes ──────────────────────────────────────
            { path: 'contact', element: <Suspense fallback={<PageLoader />}><Contact /></Suspense> },
            { path: 'faq', element: <Suspense fallback={<PageLoader />}><FAQ /></Suspense> },
            { path: 'shipping', element: <Suspense fallback={<PageLoader />}><Shipping /></Suspense> },
            { path: 'returns', element: <Suspense fallback={<PageLoader />}><Returns /></Suspense> },
            { path: 'privacy', element: <Suspense fallback={<PageLoader />}><Privacy /></Suspense> },
            { path: 'terms', element: <Suspense fallback={<PageLoader />}><Terms /></Suspense> },

            // ─── Catch-all ────────────────────────────────────────────────
            { path: '*', element: <Suspense fallback={<PageLoader />}><NotFound /></Suspense> },

            // ─── Semi-public (works for guests too) ────────────────────────
            {
                path: 'cart',
                element: <Suspense fallback={<PageLoader />}><Cart /></Suspense>
            },
            {
                path: 'wishlist',
                element: <Suspense fallback={<PageLoader />}><Wishlist /></Suspense>
            },

            // ─── Protected routes (require user login) ─────────────────────
            {
                path: 'checkout',
                element: (
                    <ProtectedRoute>
                        <Suspense fallback={<PageLoader />}><Checkout /></Suspense>
                    </ProtectedRoute>
                )
            },
            {
                path: 'orders',
                element: (
                    <ProtectedRoute>
                        <Suspense fallback={<PageLoader />}><OrderHistory /></Suspense>
                    </ProtectedRoute>
                )
            },
            {
                path: 'profile',
                element: (
                    <ProtectedRoute>
                        <Suspense fallback={<PageLoader />}><Profile /></Suspense>
                    </ProtectedRoute>
                )
            },

            // ─── Admin routes ──────────────────────────────────────────────
            {
                path: 'admin/login',
                element: <Suspense fallback={<PageLoader />}><AdminLogin /></Suspense>
            },
            {
                path: 'admin',
                element: (
                    <AdminRoute>
                        <Suspense fallback={<PageLoader />}><AdminLayout /></Suspense>
                    </AdminRoute>
                ),
                children: [
                    { index: true, element: <Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense> },
                    { path: 'products', element: <Suspense fallback={<PageLoader />}><AdminProducts /></Suspense> },
                    { path: 'categories', element: <Suspense fallback={<PageLoader />}><AdminCategories /></Suspense> },
                    { path: 'orders', element: <Suspense fallback={<PageLoader />}><AdminOrders /></Suspense> },
                    { path: 'coupons', element: <Suspense fallback={<PageLoader />}><AdminCoupons /></Suspense> },
                    { path: 'requests', element: <Suspense fallback={<PageLoader />}><AdminRequests /></Suspense> },
                ]
            },
        ],
    },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}
