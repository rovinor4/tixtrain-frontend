import React from 'react';
import { Card, Table, Spin, Empty, message, Button, Tag, Row, Col } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useFetchData } from '../utils/dataFetch';

const PassengerDashboard = () => {
    const { data: statsData, loading: statsLoading, error: statsError, refetch: statsRefetch } = useFetchData('dashboard');
    const { data: ticketsData, loading: ticketsLoading, error: ticketsError, refetch: ticketsRefetch } = useFetchData('tickets');

    const handleRefreshStats = () => {
        statsRefetch();
        message.info('Memperbarui data statistik...');
    };

    const handleRefreshTickets = () => {
        ticketsRefetch();
        message.info('Memperbarui data tiket...');
    };

    if ((statsLoading || ticketsLoading) && !statsData && !ticketsData) {
        return (
            <div className="flex items-center justify-center py-12">
                <Spin size="large" tip="Memuat data..." />
            </div>
        );
    }

    if (statsError && statsError.status === 403) {
        return (
            <Card className="bg-red-50 border border-red-200">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-700 mb-2">❌ Akses Ditolak</h2>
                    <p className="text-red-600">{statsError.message}</p>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Pengguna</h1>
                <div className="flex gap-2">
                    <Button 
                        onClick={handleRefreshStats}
                        icon={<ReloadOutlined />}
                        loading={statsLoading}
                    >
                        Refresh Stats
                    </Button>
                    <Button 
                        type="primary"
                        onClick={handleRefreshTickets}
                        icon={<ReloadOutlined />}
                        loading={ticketsLoading}
                    >
                        Refresh Tiket
                    </Button>
                </div>
            </div>

            {statsData && !statsData.items && (
                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} lg={6}>
                        <Card className="shadow-md hover:shadow-lg transition-shadow">
                            <div className="text-center">
                                <p className="text-slate-600 text-sm font-semibold mb-2">TIKET SAYA</p>
                                <p className="text-4xl font-bold text-blue-600">
                                    {statsData.total_tickets?.toLocaleString('id-ID') || 0}
                                </p>
                            </div>
                        </Card>
                    </Col>
                </Row>
            )}

            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Tiket Saya</h2>
                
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
                        <TicketsTable data={ticketsData.items} pagination={ticketsData} loading={ticketsLoading} />
                    </Card>
                ) : ticketsLoading ? (
                    <Card className="shadow-md">
                        <div className="flex items-center justify-center py-12">
                            <Spin size="large" tip="Memuat tiket..." />
                        </div>
                    </Card>
                ) : (
                    <Card className="bg-gray-50 border border-gray-200">
                        <Empty description="Anda belum memiliki tiket" />
                    </Card>
                )}
            </div>

            <Card className="bg-blue-50 border border-blue-200">
                <h3 className="font-bold text-slate-800 mb-3">ℹ️ Informasi</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                    <li>✓ Menampilkan tiket milik Anda</li>
                    <li>✓ Data di-update dari API real-time</li>
                    <li>✓ Hanya tiket Anda sendiri yang ditampilkan</li>
                    <li>✓ Jika role tidak sesuai, akan ditampilkan pesan error 403</li>
                </ul>
            </Card>
        </div>
    );
};

const TicketsTable = ({ data, pagination, loading }) => {
    const columns = [
        {
            title: 'ID Tiket',
            dataIndex: 'id',
            key: 'id',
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
            loading={loading}
        />
    );
};

export default PassengerDashboard;
