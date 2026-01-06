import React, { useState } from 'react';
import { Card, Row, Col, Spin, Empty, message, Button, Table, Tag } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useFetchData } from '../utils/dataFetch';

const AdminDashboard = () => {
    const [ticketsPage, setTicketsPage] = useState(1);
    const { data, loading, error, refetch } = useFetchData('dashboard');
    const { data: ticketsData, loading: ticketsLoading, error: ticketsError, refetch: ticketsRefetch } = useFetchData('tickets', { pageNum: ticketsPage });

    const handleRefresh = () => {
        refetch();
        message.info('Memperbarui data...');
    };

    if (loading && !data) {
        return (
            <div className="flex items-center justify-center py-12">
                <Spin size="large" tip="Memuat data..." />
            </div>
        );
    }

    if (error && error.status === 403) {
        return (
            <Card className="bg-red-50 border border-red-200">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-700 mb-2">❌ Akses Ditolak</h2>
                    <p className="text-red-600">{error.message}</p>
                </div>
            </Card>
        );
    }

    if (error) {
        return (
            <Card className="bg-orange-50 border border-orange-200">
                <div className="text-center mb-4">
                    <h2 className="text-2xl font-bold text-orange-700 mb-2">⚠️ Error</h2>
                    <p className="text-orange-600 mb-4">{error.message}</p>
                </div>
                <div className="flex justify-center">
                    <Button type="primary" onClick={handleRefresh} icon={<ReloadOutlined />}>
                        Coba Lagi
                    </Button>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header dengan tombol refresh */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Admin</h1>
                <Button
                    type="primary"
                    onClick={handleRefresh}
                    icon={<ReloadOutlined />}
                    loading={loading}
                >
                    Refresh
                </Button>
            </div>

            {/* Stats Cards */}
            {data && !data.items && (
                <Row gutter={[16, 16]}>
                    {/* Total Users */}
                    <Col xs={24} sm={12} lg={6}>
                        <Card className="shadow-md hover:shadow-lg transition-shadow">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL USERS</p>
                                <p className="text-4xl font-bold text-blue-600">
                                    {data.total_users?.toLocaleString('id-ID') || 0}
                                </p>
                            </div>
                        </Card>
                    </Col>

                    {/* Total Tickets */}
                    <Col xs={24} sm={12} lg={6}>
                        <Card className="shadow-md hover:shadow-lg transition-shadow">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL TIKET</p>
                                <p className="text-4xl font-bold text-green-600">
                                    {data.total_tickets?.toLocaleString('id-ID') || 0}
                                </p>
                            </div>
                        </Card>
                    </Col>

                    {/* Total Stations */}
                    <Col xs={24} sm={12} lg={6}>
                        <Card className="shadow-md hover:shadow-lg transition-shadow">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL STASIUN</p>
                                <p className="text-4xl font-bold text-orange-600">
                                    {data.total_stations?.toLocaleString('id-ID') || 0}
                                </p>
                            </div>
                        </Card>
                    </Col>

                    {/* Total Trains */}
                    <Col xs={24} sm={12} lg={6}>
                        <Card className="shadow-md hover:shadow-lg transition-shadow">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL KERETA</p>
                                <p className="text-4xl font-bold text-purple-600">
                                    {data.total_trains?.toLocaleString('id-ID') || 0}
                                </p>
                            </div>
                        </Card>
                    </Col>

                    {/* Total Revenue */}
                    <Col xs={24} lg={12}>
                        <Card className="shadow-md bg-linear-to-r from-indigo-50 to-blue-50">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TOTAL REVENUE</p>
                                <p className="text-4xl font-bold text-indigo-600">
                                    Rp {data.total_revenue?.toLocaleString('id-ID') || 0}
                                </p>
                                <p className="text-slate-500 text-xs mt-2">
                                    Pendapatan keseluruhan dari semua tiket
                                </p>
                            </div>
                        </Card>
                    </Col>
                </Row>
            )}

            {!data && !loading && (
                <Empty description="Tidak ada data" />
            )}

            {/* Info Card */}
            <Card className="bg-blue-50 border border-blue-200">
                <h3 className="font-bold text-slate-800 mb-3">ℹ️ Informasi Dashboard</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                    <li>✓ Data di-update dari API real-time</li>
                    <li>✓ Hanya admin yang dapat mengakses dashboard ini</li>
                    <li>✓ Jika role tidak sesuai, akan ditampilkan pesan error 403</li>
                    <li>✓ Klik tombol Refresh untuk memperbarui data</li>
                </ul>
            </Card>

            {/* Tickets Section */}
            <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-slate-800">Daftar Tiket</h2>
                    <Button
                        type="primary"
                        onClick={() => {
                            ticketsRefetch();
                            message.info('Memperbarui data tiket...');
                        }}
                        icon={<ReloadOutlined />}
                        loading={ticketsLoading}
                    >
                        Refresh Tiket
                    </Button>
                </div>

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
                            <Button type="primary" onClick={ticketsRefetch} icon={<ReloadOutlined />}>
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
        </div>
    );
};

const TicketsTable = ({ data, pagination, loading, onPageChange }) => {
    const columns = [
        {
            title: 'ID Tiket',
            dataIndex: 'ID',
            key: 'ID',
            width: 100,
            render: (text) => text || '-',
        },
        {
            title: 'User ID',
            dataIndex: 'UserID',
            key: 'UserID',
            width: 100,
            render: (text) => text || '-',
        },
        {
            title: 'Schedule ID',
            dataIndex: 'ScheduleID',
            key: 'ScheduleID',
            width: 120,
            render: (text) => text || '-',
        },
        {
            title: 'Harga',
            dataIndex: 'Price',
            key: 'Price',
            width: 140,
            render: (price) => {
                if (price === null || price === undefined) return '-';
                return `Rp ${price.toLocaleString('id-ID')}`;
            },
        },
        {
            title: 'Status',
            dataIndex: 'Status',
            key: 'Status',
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
            dataIndex: 'CreatedAt',
            key: 'CreatedAt',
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
                showSizeChanger: false,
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

export default AdminDashboard;
