import { useState, useEffect } from 'react';
import { getUserRole, apiCall } from './auth';

/**
 * Custom hook untuk fetch data berdasarkan role dan page
 * @param {string} page - Page name (dashboard, tickets, stations, etc)
 * @param {object} options - Additional options (page, per_page, etc)
 * @returns {object} - { data, loading, error, refetch }
 */
export const useFetchData = (page, options = {}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const role = getUserRole();

    const getEndpoint = () => {
        const { pageNum = 1, perPage = 10 } = options;

        // Admin endpoints
        if (role === 'admin') {
            switch (page.toLowerCase()) {
                case 'dashboard':
                    return '/admin/stats';
                case 'stations':
                    return `/admin/stations?page=${pageNum}&per_page=${perPage}`;
                case 'tickets':
                    return `/admin/tickets?page=${pageNum}&per_page=${perPage}`;
                case 'schedules':
                    return `/admin/schedules?page=${pageNum}&per_page=${perPage}`;
                case 'users':
                    return `/admin/users?page=${pageNum}&per_page=${perPage}`;
                default:
                    return null;
            }
        }

        // Staff endpoints
        if (role === 'staff') {
            switch (page.toLowerCase()) {
                case 'dashboard':
                    return '/staff/stats';
                case 'tickets':
                    return `/staff/tickets?page=${pageNum}&per_page=${perPage}`;
                case 'schedules':
                    return `/staff/schedules?page=${pageNum}&per_page=${perPage}`;
                default:
                    return null;
            }
        }

        // Passenger endpoints
        if (role === 'passenger') {
            switch (page.toLowerCase()) {
                case 'dashboard':
                    return '/passenger/stats';
                case 'tickets':
                    return `/passenger/tickets?page=${pageNum}&per_page=${perPage}`;
                default:
                    return null;
            }
        }

        return null;
    };

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            if (!role) {
                throw {
                    status: 401,
                    message: 'Unauthorized: No role found'
                };
            }

            const endpoint = getEndpoint();
            if (!endpoint) {
                throw {
                    status: 403,
                    message: `Forbidden: Role '${role}' tidak memiliki akses ke halaman '${page}'`
                };
            }

            const response = await apiCall(endpoint);

            // Handle different response formats
            // For stats: { data: { total_users, ... } }
            // For lists: { data: [...], page, page_size, ... }
            const responseData = response.data;

            if (Array.isArray(responseData)) {
                // List response with pagination
                const dataWithPagination = {
                    items: responseData,
                    page: response.page || 1,
                    page_size: response.page_size || 10,
                    total: response.total || 0,
                    offset: response.offset || 0
                };
                setData(dataWithPagination);
            } else if (typeof responseData === 'object' && responseData !== null) {
                // Stats/summary response
                setData(responseData);
            } else {
                // Fallback
                setData(responseData);
            }

            setError(null);
        } catch (err) {
            setData(null);
            setError({
                status: err.status || 500,
                message: err.message || 'Terjadi kesalahan saat memuat data',
                errors: err.errors || {}
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, role, options.pageNum, options.perPage]);

    const refetch = () => {
        fetchData();
    };

    return { data, loading, error, refetch };
};

/**
 * Hook untuk check apakah user punya akses ke page
 * @param {string} page - Page name
 * @returns {boolean} - true jika punya akses
 */
export const useCanAccessPage = (page) => {
    const role = getUserRole();

    const allowedPages = {
        admin: ['dashboard', 'stations', 'tickets', 'schedules', 'users', 'profile'],
        staff: ['dashboard', 'tickets', 'schedules', 'profile'],
        passenger: ['dashboard', 'tickets', 'profile']
    };

    if (!role) return false;
    if (!allowedPages[role]) return false;

    return allowedPages[role].includes(page.toLowerCase());
};
