import React, { useState, useEffect } from 'react';
import { Card, Button, message, Spin, Row, Col, Descriptions } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { logout, getToken, getUserRoles } from '../utils/auth';

const ProfilePage = () => {
    const [loading, setLoading] = useState(false);
    const [userInfo, setUserInfo] = useState(null);
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        // Get user info from localStorage
        const token = getToken();
        if (typeof window !== 'undefined') {
            const userStr = localStorage.getItem('userData');
            const userRoles = localStorage.getItem('userRoles');

            if (userStr) {
                try {
                    setUserInfo(JSON.parse(userStr));
                } catch (e) {
                    console.error('Error parsing user data:', e);
                }
            }

            if (userRoles) {
                try {
                    setRoles(JSON.parse(userRoles));
                } catch (e) {
                    console.error('Error parsing roles:', e);
                }
            }
        }
    }, []);

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
            message.success('Logout berhasil!');
            setTimeout(() => {
                window.location.href = '/login';
            }, 1000);
        } catch (error) {
            message.error('Logout gagal');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">Profile Saya</h1>
                    <p className="text-slate-600">Informasi akun pengguna</p>
                </div>

                <Spin spinning={loading}>
                    <Row gutter={[16, 16]}>
                        {/* User Info Card */}
                        <Col xs={24} lg={16}>
                            <Card className="shadow-lg">
                                <div className="flex items-center mb-6">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mr-6">
                                        <UserOutlined className="text-3xl text-blue-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-800">
                                            {userInfo?.name || 'Nama Pengguna'}
                                        </h2>
                                        <p className="text-slate-600">{userInfo?.email || 'email@example.com'}</p>
                                    </div>
                                </div>

                                <Descriptions bordered size="small" className="mb-6">
                                    <Descriptions.Item label="ID Pengguna" span={3}>
                                        {userInfo?.id || '-'}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Email" span={3}>
                                        {userInfo?.email || '-'}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Nama" span={3}>
                                        {userInfo?.name || '-'}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Role" span={3}>
                                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                            {roles && roles.length > 0 ? roles[0] : '-'}
                                        </span>
                                    </Descriptions.Item>
                                </Descriptions>

                                <div className="mt-8">
                                    <Button
                                        type="primary"
                                        danger
                                        size="large"
                                        icon={<LogoutOutlined />}
                                        onClick={handleLogout}
                                        loading={loading}
                                        block
                                    >
                                        Logout
                                    </Button>
                                </div>
                            </Card>
                        </Col>

                        {/* Info Card */}
                        <Col xs={24} lg={8}>
                            <Card className="shadow-lg bg-blue-50">
                                <h3 className="font-bold text-slate-800 mb-4">Informasi</h3>
                                <div className="space-y-3 text-sm">
                                    <div>
                                        <p className="font-semibold text-slate-700">Status Akun</p>
                                        <p className="text-green-600">✓ Aktif</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-700">Akses</p>
                                        <p className="text-slate-600">
                                            {roles && roles.length > 0 ? (
                                                <>
                                                    {roles.map((role, idx) => (
                                                        <span key={idx} className="inline-block mr-2">
                                                            {role}
                                                            {idx < roles.length - 1 && ','}
                                                        </span>
                                                    ))}
                                                </>
                                            ) : (
                                                'Tidak ada'
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Spin>
            </div>
        </div>
    );
};

export default ProfilePage;
