import React from 'react';
import { Button, Result } from 'antd';
import { LockOutlined } from '@ant-design/icons';

const Error403Page = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="text-center max-w-md w-full px-6 py-12">
                {/* Warning Icon */}
                <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full">
                        <LockOutlined className="text-5xl text-red-600" />
                    </div>
                </div>

                {/* Error Code & Title */}
                <h1 className="text-5xl font-bold text-red-600 mb-2">403</h1>
                <h2 className="text-2xl font-semibold text-slate-800 mb-6">Akses Ditolak</h2>

                {/* Main Message */}
                <p className="text-lg text-slate-700 mb-4 leading-relaxed">
                    Maaf, Anda tidak memiliki izin untuk mengakses halaman ini
                </p>

                {/* Explanation */}
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Hanya administrator yang dapat mengakses fitur ini. Hubungi administrator sistem jika Anda merasa ini adalah kesalahan.
                </p>

                {/* Return Button */}
                <div className="flex gap-3 justify-center">
                    <Button
                        type="primary"
                        size="large"
                        onClick={() => window.location.href = '/'}
                        className="px-8"
                    >
                        Kembali ke Beranda
                    </Button>
                </div>

                {/* Additional Info */}
                <div className="mt-12 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-slate-600">
                        <strong>Kode Error:</strong> 403 Forbidden
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                        Jika Anda memerlukan bantuan, silakan hubungi: <strong>support@tixtrain.com</strong>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Error403Page;
