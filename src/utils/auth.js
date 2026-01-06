// src/utils/auth.js

const API_BASE_URL = import.meta.env.PUBLIC_API_BASE_URL || 'http://localhost:8080';

/**
 * Get user token from localStorage
 * @returns {string|null} User token or null
 */
export const getToken = () => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('authToken') || null;
    }
    return null;
};

/**
 * Get user roles from localStorage
 * @returns {string[]|null} User roles array or null
 */
export const getUserRoles = () => {
    if (typeof window !== 'undefined') {
        const rolesStr = localStorage.getItem('userRoles');
        return rolesStr ? JSON.parse(rolesStr) : null;
    }
    return null;
};

/**
 * Get primary user role (first role in array)
 * @returns {string|null} Primary role or null
 */
export const getUserRole = () => {
    const roles = getUserRoles();
    return roles && roles.length > 0 ? roles[0] : null;
};

/**
 * Get dashboard URL based on user role
 * @returns {string|null} Dashboard URL or null
 */
export const getDashboardUrl = () => {
    const role = getUserRole();
    if (!role) return null;

    switch (role.toLowerCase()) {
        case 'admin':
            return '/admin';
        case 'staff':
            return '/staf';
        case 'passenger':
            return '/user';
        default:
            return '/user';
    }
};

/**
 * Check if user has required role
 * @param {string|string[]} requiredRole - Role(s) required to access
 * @returns {boolean}
 */
export const hasRole = (requiredRole) => {
    const roles = getUserRoles();
    if (!roles || roles.length === 0) return false;

    if (Array.isArray(requiredRole)) {
        return requiredRole.some(req =>
            roles.some(role => role.toLowerCase() === req.toLowerCase())
        );
    }
    return roles.some(role => role.toLowerCase() === requiredRole.toLowerCase());
};

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
    if (typeof window !== 'undefined') {
        return !!localStorage.getItem('authToken');
    }
    return false;
};

/**
 * Login user with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{token: string, roles: string[], message: string}>}
 */
export const login = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw {
                status: response.status,
                errors: data.errors || {},
                message: data.message || 'Login failed'
            };
        }

        if (data.data && data.data.token) {
            localStorage.setItem('authToken', data.data.token);

            // Extract roles from response
            const roles = data.data.roles || ['passenger'];
            localStorage.setItem('userRoles', JSON.stringify(roles));

            // Store user data
            if (data.data.user) {
                localStorage.setItem('userData', JSON.stringify(data.data.user));
            }

            return {
                token: data.data.token,
                roles: roles,
                message: data.message,
                user: data.data.user
            };
        }

        throw new Error('No token in response');
    } catch (error) {
        throw error;
    }
};

/**
 * Register new user
 * @param {Object} userData
 * @returns {Promise<{token: string, roles: string[], message: string}>}
 */
export const register = async (userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw {
                status: response.status,
                errors: data.errors || {},
                message: data.message || 'Registration failed'
            };
        }

        if (data.data && data.data.token) {
            localStorage.setItem('authToken', data.data.token);

            // Extract roles from response
            const roles = data.data.roles || ['passenger'];
            localStorage.setItem('userRoles', JSON.stringify(roles));

            // Store user data
            if (data.data.user) {
                localStorage.setItem('userData', JSON.stringify(data.data.user));
            }

            return {
                token: data.data.token,
                roles: roles,
                message: data.message,
                user: data.data.user
            };
        }

        throw new Error('No token in response');
    } catch (error) {
        throw error;
    }
};

/**
 * Logout user
 */
export const logout = async () => {
    try {
        const token = getToken();
        if (token) {
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            });
        }
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('authToken');
            localStorage.removeItem('userRoles');
            localStorage.removeItem('userData');
        }
    }
};

/**
 * Set authorization header for API calls
 */
export const getAuthHeaders = () => {
    const token = getToken();
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};

/**
 * Make authenticated API call
 * @param {string} endpoint
 * @param {Object} options
 * @returns {Promise}
 */
export const apiCall = async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            ...getAuthHeaders(),
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw {
            status: response.status,
            errors: data.errors || {},
            message: data.message || 'API call failed'
        };
    }

    return data;
};
