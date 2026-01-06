import React, { useState, useEffect } from 'react';
import { Button, Card, Row, Col, Badge, message } from 'antd';
import { logout, getUserRole, isAuthenticated } from '../utils/auth';

const RoleSelector = () => {
    const [currentRole, setCurrentRole] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is authenticated
        if (isAuthenticated()) {
            const role = getUserRole();
            setCurrentRole(role);
        }
        setLoading(false);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            setCurrentRole(null);
            message.success('Logout berhasil!');
            // Redirect to login
            window.location.href = '/login';
        } catch (error) {
            message.error('Logout gagal');
        }
    };

    const handleNavigate = (path) => {
        window.location.href = path;
    };

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    if (!currentRole) {
        return (
            <div className="py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-slate-800 mb-2">TixTrain - Selamat Datang</h1>
                        <p className="text-slate-600">Sistem Pemesanan Tiket Kereta</p>
                    </div>

                    <Card className="text-center shadow-lg">
                        <p className="text-slate-600 mb-6">Anda belum login. Silakan login untuk melanjutkan.</p>
                        <Row gutter={[12, 12]} justify="center">
                            <Col xs={24} sm={12} md={6}>
                                <Button type="primary" block size="large" onClick={() => handleNavigate('/login')}>
                                    Login
                                </Button>
                            </Col>
                            <Col xs={24} sm={12} md={6}>
                                <Button block size="large" onClick={() => handleNavigate('/register')}>
                                    Daftar
                                </Button>
                            </Col>
                        </Row>
                    </Card>
                </div>
            </div>
        );
    }

    const roleInfo = {
        admin: {
            label: 'Admin',
            color: '#f5222d',
            description: 'Akses penuh ke semua fitur'
        },
        staff: {
            label: 'Staff',
            color: '#faad14',
            description: 'Akses terbatas ke jadwal dan tiket'
        },
        passenger: {
            label: 'Penumpang',
            color: '#52c41a',
            description: 'Akses ke halaman pencarian dan pembelian tiket'
        }
    };

    const role = roleInfo[currentRole] || { label: currentRole, color: '#1890ff', description: 'User' };
    return (
        <div className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">Dashboard - TixTrain</h1>
                    <p className="text-slate-600">Sistem Pemesanan Tiket Kereta</p>
                </div>

                {/* Current User Info */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-600">Role Saat Ini</p>
                            <p className="text-2xl font-bold text-primary">{role.label.toUpperCase()}</p>
                            <p className="text-sm text-slate-600 mt-2">{role.description}</p>
                        </div>
                        <Button danger onClick={handleLogout} size="large">
                            Logout
                        </Button>
                    </div>
                </div>

                {/* Navigation Cards */}
                <Card className="bg-white shadow-md">
                    <h2 className="text-xl font-semibold text-slate-800 mb-6">Navigasi Aplikasi</h2>

                    <Row gutter={[12, 12]}>
                        {currentRole === 'admin' && (
                            <>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" type="primary" onClick={() => handleNavigate('/admin/')}>
                                        Admin Dashboard
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/admin/users')}>
                                        Kelola User
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/admin/tickets')}>
                                        Kelola Tiket
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/admin/schedules')}>
                                        Kelola Jadwal
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/admin/stations')}>
                                        Kelola Stasiun
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/admin/reports')}>
                                        Laporan
                                    </Button>
                                </Col>
                            </>
                        )}

                        {currentRole === 'staff' && (
                            <>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" type="primary" onClick={() => handleNavigate('/staf/')}>
                                        Staff Dashboard
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/staf/tickets')}>
                                        Kelola Tiket
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/staf/schedules')}>
                                        Kelola Jadwal
                                    </Button>
                                </Col>
                            </>
                        )}

                        {currentRole === 'passenger' && (
                            <>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" type="primary" onClick={() => handleNavigate('/user/')}>
                                        User Dashboard
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/user/ticket/search')}>
                                        Cari Tiket
                                    </Button>
                                </Col>
                                <Col xs={24} sm={12} md={6}>
                                    <Button block size="large" onClick={() => handleNavigate('/user/transaction')}>
                                        Transaksi Saya
                                    </Button>
                                </Col>
                            </>
                        )}
                    </Row>

                    {/* Access Info */}
                    <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="font-semibold text-slate-800 mb-3">Informasi Aplikasi:</h3>
                        <ul className="space-y-2 text-sm text-slate-700">
                            <li><strong>API Base URL:</strong> http://localhost:8080</li>
                            <li><strong>Autentikasi:</strong> Token-based dengan Bearer Token</li>
                            <li><strong>Durasi Token:</strong> 24 jam dari login</li>
                            <li><strong>Role Anda:</strong> {role.label}</li>
                        </ul>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default RoleSelector;
