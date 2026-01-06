import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Spin, Select, DatePicker } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, IdcardOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { register, getDashboardUrl } from '../utils/auth';

const RegisterForm = () => {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const [errors, setErrors] = useState({});

    const handleRegister = async (values) => {
        setLoading(true);
        setErrors({});

        try {
            // Format date_of_birth to YYYY-MM-DD
            const dateOfBirth = values.date_of_birth
                ? values.date_of_birth.format('YYYY-MM-DD')
                : null;

            const registerData = {
                name: values.name,
                email: values.email,
                password: values.password,
                password_confirm: values.password_confirm,
                date_of_birth: dateOfBirth,
                gender: values.gender,
                identity_type: values.identity_type,
                identity_card_number: values.identity_card_number
            };

            const response = await register(registerData);
            message.success('Registrasi berhasil! Redirecting...');

            // Get dashboard URL based on role
            const dashboardUrl = getDashboardUrl();

            // Redirect to appropriate dashboard
            setTimeout(() => {
                window.location.href = dashboardUrl || '/user';
            }, 1000);
        } catch (error) {
            if (error.errors) {
                setErrors(error.errors);
                message.error(error.message || 'Registrasi gagal');
            } else {
                message.error(error.message || 'Terjadi kesalahan');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-2xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">TixTrain</h1>
                    <p className="text-slate-600">Sistem Pemesanan Tiket Kereta</p>
                </div>

                {/* Register Card */}
                <Card className="shadow-lg">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">Buat Akun Baru</h2>
                        <p className="text-slate-600 text-sm">Daftar untuk mulai memesan tiket kereta</p>
                    </div>

                    <Spin spinning={loading}>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleRegister}
                            autoComplete="off"
                        >
                            {/* Name Field */}
                            <Form.Item
                                label="Nama Lengkap"
                                name="name"
                                rules={[
                                    { required: true, message: 'Nama wajib diisi' },
                                    { min: 3, message: 'Nama minimal 3 karakter' }
                                ]}
                                validateStatus={errors.name ? 'error' : ''}
                                help={errors.name}
                            >
                                <Input
                                    prefix={<UserOutlined />}
                                    placeholder="Masukkan nama lengkap Anda"
                                    size="large"
                                />
                            </Form.Item>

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
                                    placeholder="Masukkan password (minimal 8 karakter)"
                                    size="large"
                                />
                            </Form.Item>

                            {/* Password Confirm Field */}
                            <Form.Item
                                label="Konfirmasi Password"
                                name="password_confirm"
                                rules={[
                                    { required: true, message: 'Konfirmasi password wajib diisi' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            if (!value || getFieldValue('password') === value) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('Password tidak cocok'));
                                        },
                                    }),
                                ]}
                                validateStatus={errors.password_confirm ? 'error' : ''}
                                help={errors.password_confirm}
                            >
                                <Input.Password
                                    prefix={<LockOutlined />}
                                    placeholder="Konfirmasi password Anda"
                                    size="large"
                                />
                            </Form.Item>

                            {/* Date of Birth Field */}
                            <Form.Item
                                label="Tanggal Lahir"
                                name="date_of_birth"
                                rules={[
                                    { required: true, message: 'Tanggal lahir wajib diisi' }
                                ]}
                                validateStatus={errors.date_of_birth ? 'error' : ''}
                                help={errors.date_of_birth}
                            >
                                <DatePicker
                                    size="large"
                                    style={{ width: '100%' }}
                                    placeholder="Pilih tanggal lahir"
                                    format="YYYY-MM-DD"
                                    disabledDate={(current) => {
                                        return current && current > dayjs().endOf('day');
                                    }}
                                />
                            </Form.Item>

                            {/* Gender Field */}
                            <Form.Item
                                label="Jenis Kelamin"
                                name="gender"
                                rules={[
                                    { required: true, message: 'Jenis kelamin wajib dipilih' }
                                ]}
                                validateStatus={errors.gender ? 'error' : ''}
                                help={errors.gender}
                            >
                                <Select
                                    size="large"
                                    placeholder="Pilih jenis kelamin"
                                    options={[
                                        { label: 'Laki-laki', value: 'Male' },
                                        { label: 'Perempuan', value: 'Female' }
                                    ]}
                                />
                            </Form.Item>

                            {/* Identity Type Field */}
                            <Form.Item
                                label="Jenis Identitas"
                                name="identity_type"
                                rules={[
                                    { required: true, message: 'Jenis identitas wajib dipilih' }
                                ]}
                                validateStatus={errors.identity_type ? 'error' : ''}
                                help={errors.identity_type}
                            >
                                <Select
                                    size="large"
                                    placeholder="Pilih jenis identitas"
                                    options={[
                                        { label: 'KTP', value: 'KTP' },
                                        { label: 'SIM', value: 'SIM' },
                                        { label: 'Passport', value: 'Passport' }
                                    ]}
                                />
                            </Form.Item>

                            {/* Identity Card Number Field */}
                            <Form.Item
                                label="Nomor Identitas"
                                name="identity_card_number"
                                rules={[
                                    { required: true, message: 'Nomor identitas wajib diisi' },
                                    { min: 10, message: 'Nomor identitas minimal 10 karakter' }
                                ]}
                                validateStatus={errors.identity_card_number ? 'error' : ''}
                                help={errors.identity_card_number}
                            >
                                <Input
                                    prefix={<IdcardOutlined />}
                                    placeholder="Masukkan nomor identitas"
                                    size="large"
                                />
                            </Form.Item>

                            {/* Register Button */}
                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    block
                                    size="large"
                                    loading={loading}
                                >
                                    Daftar
                                </Button>
                            </Form.Item>
                        </Form>
                    </Spin>

                    {/* Login Link */}
                    <div className="text-center">
                        <p className="text-slate-600 text-sm">
                            Sudah punya akun?{' '}
                            <a
                                href="/login"
                                className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                                Login di sini
                            </a>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default RegisterForm;
