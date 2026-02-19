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
}

export default function AdminRoute({ children }: AdminRouteProps) {
    const { isAdminAuthenticated } = useAdminStore();

    if (!isAdminAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    return <>{children}</>;
}
