import React, { useState } from 'react';
import { Card, Table, Spin, Empty, message, Button, Tag } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useFetchData } from '../utils/dataFetch';

const StaffDashboard = () => {
    const [ticketsPage, setTicketsPage] = useState(1);
    const { data: ticketsData, loading: ticketsLoading, error: ticketsError, refetch: ticketsRefetch } = useFetchData('tickets', { pageNum: ticketsPage });

    const handleRefreshTickets = () => {
        ticketsRefetch();
        message.info('Memperbarui data tiket...');
    };

    if (ticketsLoading && !ticketsData) {
        return (
            <div className="flex items-center justify-center py-12">
                <Spin size="large" tip="Memuat data..." />
            </div>
        );
    }

    if (ticketsError && ticketsError.status === 403) {
        return (
            <Card className="bg-red-50 border border-red-200">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-700 mb-2">❌ Akses Ditolak</h2>
                    <p className="text-red-600">{ticketsError.message}</p>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Staff</h1>
                <Button
                    type="primary"
                    onClick={handleRefreshTickets}
                    icon={<ReloadOutlined />}
                    loading={ticketsLoading}
                >
                    Refresh Tiket
                </Button>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Daftar Tiket</h2>

                {ticketsError && ticketsError.status === 403 ? (
                    <Card className="bg-red-50 border border-red-200">
                        <div className="text-center">
                            <h3 className="text-lg font-bold text-red-700">❌ Akses Ditolak</h3>
                            <p className="text-red-600">{ticketsError.message}</p>
                        </div>
                    </Card>
                ) : ticketsError ? (
                    <Card className="bg-orange-50 border border-orange-200">
                        <div className="text-center mb-4">
                            <h3 className="text-lg font-bold text-orange-700">⚠️ Error</h3>
                            <p className="text-orange-600 mb-4">{ticketsError.message}</p>
                        </div>
                        <div className="flex justify-center">
                            <Button type="primary" onClick={handleRefreshTickets} icon={<ReloadOutlined />}>
                                Coba Lagi
                            </Button>
                        </div>
                    </Card>
                ) : ticketsData && ticketsData.items && Array.isArray(ticketsData.items) && ticketsData.items.length > 0 ? (
                    <Card className="shadow-md">
                        <TicketsTable data={ticketsData.items} pagination={ticketsData} loading={ticketsLoading} onPageChange={setTicketsPage} />
                    </Card>
                ) : ticketsLoading ? (
                    <Card className="shadow-md">
                        <div className="flex items-center justify-center py-12">
                            <Spin size="large" tip="Memuat tiket..." />
                        </div>
                    </Card>
                ) : (
                    <Card className="bg-gray-50 border border-gray-200">
                        <Empty description="Tidak ada data tiket" />
                    </Card>
                )}
            </div>

            <Card className="bg-blue-50 border border-blue-200">
                <h3 className="font-bold text-slate-800 mb-3">ℹ️ Informasi Dashboard Staff</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                    <li>✓ Menampilkan daftar tiket yang perlu diproses</li>
                    <li>✓ Data di-update dari API real-time</li>
                    <li>✓ Hanya staff yang dapat mengakses dashboard ini</li>
                    <li>✓ Jika role tidak sesuai, akan ditampilkan pesan error 403</li>
                    <li>✓ Klik tombol Refresh untuk memperbarui data tiket</li>
                </ul>
            </Card>
        </div>
    );
};

const TicketsTable = ({ data, pagination, loading, onPageChange }) => {
    const columns = [
        {
            title: 'ID Tiket',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            render: (text) => text || '-',
        },
        {
            title: 'User ID',
            dataIndex: 'user_id',
            key: 'user_id',
            width: 100,
            render: (text) => text || '-',
        },
        {
            title: 'Schedule ID',
            dataIndex: 'schedule_id',
            key: 'schedule_id',
            width: 120,
            render: (text) => text || '-',
        },
        {
            title: 'Harga',
            dataIndex: 'price',
            key: 'price',
            width: 140,
            render: (price) => {
                if (price === null || price === undefined) return '-';
                return `Rp ${price.toLocaleString('id-ID')}`;
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status) => {
                if (!status) return '-';
                let color = 'default';
                if (status === 'confirmed') color = 'green';
                if (status === 'pending') color = 'orange';
                if (status === 'cancelled') color = 'red';
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Dibuat',
            dataIndex: 'created_at',
            key: 'created_at',
            width: 140,
            render: (date) => {
                if (!date) return '-';
                try {
                    return new Date(date).toLocaleDateString('id-ID');
                } catch {
                    return '-';
                }
            },
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={data.map((item, idx) => ({ ...item, key: item.id || idx }))}
            pagination={{
                current: pagination?.page || 1,
                pageSize: pagination?.page_size || 10,
                total: pagination?.total || 0,
                showSizeChanger: true,
                showTotal: (total) => `Total ${total} tiket`,
            }}
            onChange={(paginationConfig) => {
                if (onPageChange) {
                    onPageChange(paginationConfig.current);
                }
            }}
            loading={loading}
        />
    );
};

export default StaffDashboard;
