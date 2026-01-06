import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Spin, Checkbox } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { login, getDashboardUrl } from '../utils/auth';

const LoginForm = () => {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const [errors, setErrors] = useState({});

    const handleLogin = async (values) => {
        setLoading(true);
        setErrors({});

        try {
            const response = await login(values.email, values.password);
            message.success('Login berhasil! Redirecting...');

            // Get dashboard URL based on role
            const dashboardUrl = getDashboardUrl();

            // Redirect to appropriate dashboard
            setTimeout(() => {
                window.location.href = dashboardUrl || '/user';
            }, 1000);
        } catch (error) {
            if (error.errors) {
                setErrors(error.errors);
                message.error(error.message || 'Login gagal');
            } else {
                message.error(error.message || 'Terjadi kesalahan');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">TixTrain</h1>
                    <p className="text-slate-600">Sistem Pemesanan Tiket Kereta</p>
                </div>

                {/* Login Card */}
                <Card className="shadow-lg">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">Login</h2>
                        <p className="text-slate-600 text-sm">Masukkan email dan password Anda</p>
                    </div>

                    <Spin spinning={loading}>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleLogin}
                            autoComplete="off"
                        >
                            {/* Email Field */}
                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[
                                    { required: true, message: 'Email wajib diisi' },
                                    { type: 'email', message: 'Format email tidak valid' }
                                ]}
                                validateStatus={errors.email ? 'error' : ''}
                                help={errors.email}
                            >
                                <Input
                                    prefix={<MailOutlined />}
                                    placeholder="Masukkan email Anda"
                                    size="large"
                                    type="email"
                                />
                            </Form.Item>

                            {/* Password Field */}
                            <Form.Item
                                label="Password"
                                name="password"
                                rules={[
                                    { required: true, message: 'Password wajib diisi' },
                                    { min: 8, message: 'Password minimal 8 karakter' }
                                ]}
                                validateStatus={errors.password ? 'error' : ''}
                                help={errors.password}
                            >
                                <Input.Password
                                    prefix={<LockOutlined />}
                                    placeholder="Masukkan password Anda"
                                    size="large"
                                />
                            </Form.Item>

                            {/* Remember Me */}
                            <Form.Item name="remember" valuePropName="checked" initialValue={false}>
                                <Checkbox>Ingat saya</Checkbox>
                            </Form.Item>

                            {/* Login Button */}
                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    block
                                    size="large"
                                    loading={loading}
                                >
                                    Login
                                </Button>
                            </Form.Item>
                        </Form>
                    </Spin>

                    {/* Register Link */}
                    <div className="text-center">
                        <p className="text-slate-600 text-sm">
                            Belum punya akun?{' '}
                            <a
                                href="/register"
                                className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                                Daftar di sini
                            </a>
                        </p>
                    </div>
                </Card>

                {/* Test Account Info */}
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900 font-semibold mb-2">Akun Test:</p>
                    <p className="text-xs text-blue-800">
                        <strong>Email:</strong> user@example.com<br />
                        <strong>Password:</strong> password123
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
