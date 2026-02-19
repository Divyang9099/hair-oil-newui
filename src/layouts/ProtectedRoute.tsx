/**
 * layouts/ProtectedRoute.tsx
 * Redirects unauthenticated users to /login.
 * Wrap any route that requires auth with this.
 */
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/store';
import { ROUTES } from '@/utils/constants';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isAuthenticated, user } = useAuthStore(); // Assuming useAuthStore gives user object
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }

    if (user && !user.isVerified) {
        return <Navigate to="/verify-otp" state={{ email: user.email, from: location }} replace />;
    }

    return <>{children}</>;
}
