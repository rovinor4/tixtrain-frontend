import React, { useState } from 'react';
import { Table, Button, Space, Pagination, Popconfirm, Tag } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const TicketsTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    // Sample data
    const mockTickets = Array.from({ length: 50 }, (_, i) => ({
        id: `TKT${String(i + 1).padStart(6, '0')}`,
        user: `Pengguna ${i + 1}`,
        schedule: `Jakarta - Surabaya | 10:00 - 14:30`,
        price: `Rp ${(50000 + i * 1000).toLocaleString('id-ID')}`,
        status: i % 3 === 0 ? 'Terjual' : i % 3 === 1 ? 'Tersedia' : 'Dibatalkan',
        key: i,
    }));

    const getStatusColor = (status) => {
        const colors = {
            'Terjual': 'success',
            'Tersedia': 'processing',
            'Dibatalkan': 'error',
        };
        return colors[status] || 'default';
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: '15%',
        },
        {
            title: 'Pengguna',
            dataIndex: 'user',
            key: 'user',
            width: '20%',
        },
        {
            title: 'Jadwal',
            dataIndex: 'schedule',
            key: 'schedule',
            width: '30%',
        },
        {
            title: 'Harga',
            dataIndex: 'price',
            key: 'price',
            width: '15%',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: '12%',
            render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>,
        },
        {
            title: 'Aksi',
            key: 'action',
            width: '8%',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => console.log('Edit:', record.id)}
                    >
                        Edit
                    </Button>
                    <Popconfirm
                        title="Hapus Tiket"
                        description="Apakah Anda yakin ingin menghapus tiket ini?"
                        onConfirm={() => console.log('Delete:', record.id)}
                        okText="Ya"
                        cancelText="Batal"
                    >
                        <Button
                            danger
                            size="small"
                            icon={<DeleteOutlined />}
                        >
                            Hapus
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const paginatedData = mockTickets.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Daftar Tiket</h3>

            <Table
                columns={columns}
                dataSource={paginatedData}
                pagination={false}
                bordered
                size="middle"
                className="mb-4"
            />

            <div className="flex justify-end">
                <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={mockTickets.length}
                    onChange={(page) => setCurrentPage(page)}
                    showSizeChanger={false}
                    showQuickJumper
                />
            </div>
        </div>
    );
};

export default TicketsTable;
