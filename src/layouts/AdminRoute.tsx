/**
 * layouts/AdminRoute.tsx
 * Guards admin-only routes.
 * Checks the admin store (separate from user store).
 * Redirects to /admin/login if not authenticated as admin.
 */
import { Navigate } from 'react-router-dom';
import { useAdminStore } from '@/features/admin/store';

interface AdminRouteProps {
    children: React.ReactNode;
    allowedRoles?: ('ROOT_ADMIN' | 'PRODUCT_MANAGER' | 'ORDER_MANAGER')[];
}

export default function AdminRoute({ children, allowedRoles }: AdminRouteProps) {
    const { isAdminAuthenticated, admin } = useAdminStore();

    if (!isAdminAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    if (allowedRoles && admin && !allowedRoles.includes(admin.role)) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-heritage-cream/20 text-heritage-brown">
                <div className="text-center p-8 bg-white rounded-3xl shadow-xl border border-heritage-gold/20">
                    <h1 className="text-4xl mb-4">🚫</h1>
                    <h2 className="text-2xl font-serif text-heritage-green mb-2">Access Denied</h2>
                    <p className="text-gray-500 mb-6">You do not have permission to view this page.</p>
                    <p className="text-xs bg-gray-100 p-2 rounded mb-4">Required: {allowedRoles.join(', ')}</p>
                    <button
                        onClick={() => window.history.back()}
                        className="text-heritage-gold font-bold uppercase tracking-widest text-xs hover:text-heritage-brown transition"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
