import React, { useEffect, useState } from 'react';
import { isAuthenticated, getToken, getUserRole } from '../utils/auth';

const ProtectedRoute = ({ children, requiredRole, fallback = null }) => {
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Small delay to ensure localStorage is accessible
        setTimeout(() => {
            // Check if user is authenticated with valid token
            if (!isAuthenticated() || !getToken()) {
                setIsAuthorized(false);
                setIsLoading(false);
                // Redirect to login if not authenticated
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return;
            }

            const userRole = getUserRole();

            if (!userRole) {
                setIsAuthorized(false);
                setIsLoading(false);
                // Redirect to forbidden page
                if (typeof window !== 'undefined') {
                    window.location.href = '/403';
                }
                return;
            }

            if (Array.isArray(requiredRole)) {
                setIsAuthorized(requiredRole.includes(userRole));
            } else if (requiredRole) {
                setIsAuthorized(userRole === requiredRole);
            } else {
                // No role requirement, just check authentication
                setIsAuthorized(true);
            }

            setIsLoading(false);
        }, 100);
    }, [requiredRole]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="inline-block">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                    <p className="mt-4 text-slate-600">Memuat...</p>
                </div>
            </div>
        );
    }

    if (!isAuthorized) {
        // Redirect to forbidden page
        if (typeof window !== 'undefined') {
            window.location.href = '/403';
        }
        return null;
    }

    return children;
};

export default ProtectedRoute;
