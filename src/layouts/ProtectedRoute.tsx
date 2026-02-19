/**
 * layouts/ProtectedRoute.tsx
 * Redirects unauthenticated users to /login.
 * Wrap any route that requires auth with this.
 */
import { Navigate, useLocation } from 'react-router-dom';
import { useIsAuthenticated } from '@/features/auth/store';
import { ROUTES } from '@/utils/constants';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const isAuthenticated = useIsAuthenticated();
    const location = useLocation();

    if (!isAuthenticated) {
        // Preserve the intended destination so we can redirect back after login
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }

    return <>{children}</>;
}
