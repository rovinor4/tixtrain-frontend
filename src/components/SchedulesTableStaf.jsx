import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, Modal, Form, TimePicker, Tag, Row, Col } from 'antd';
import { EditOutlined, EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const SchedulesTableStaf = () => {
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [form] = Form.useForm();

    // Sample data
    const mockSchedules = [
        {
            id: 'SCH001',
            kereta: 'Argo Bromo',
            stasiunAwal: 'Jakarta',
            stasiunAkhir: 'Surabaya',
            waktuKeberangkatan: '10:00',
            durasi: '14h 30m',
            status: 'Aktif',
            kapasitas: 500,
            tersedia: 120,
            key: 1,
        },
        {
            id: 'SCH002',
            kereta: 'Pandanaran',
            stasiunAwal: 'Bandung',
            stasiunAkhir: 'Yogyakarta',
            waktuKeberangkatan: '14:30',
            durasi: '8h 45m',
            status: 'Aktif',
            kapasitas: 400,
            tersedia: 85,
            key: 2,
        },
        {
            id: 'SCH003',
            kereta: 'Sinabung',
            stasiunAwal: 'Medan',
            stasiunAkhir: 'Aceh',
            waktuKeberangkatan: '08:00',
            durasi: '6h 20m',
            status: 'Nonaktif',
            kapasitas: 350,
            tersedia: 0,
            key: 3,
        },
        {
            id: 'SCH004',
            kereta: 'Gajayana',
            stasiunAwal: 'Malang',
            stasiunAkhir: 'Kediri',
            waktuKeberangkatan: '16:15',
            durasi: '2h 30m',
            status: 'Terjadwal',
            kapasitas: 300,
            tersedia: 250,
            key: 4,
        },
        {
            id: 'SCH005',
            kereta: 'Mutiara Timur',
            stasiunAwal: 'Makassar',
            stasiunAkhir: 'Kupang',
            waktuKeberangkatan: '19:45',
            durasi: '12h 15m',
            status: 'Aktif',
            kapasitas: 450,
            tersedia: 95,
            key: 5,
        },
    ];

    // Filter data
    const filteredData = mockSchedules.filter((schedule) => {
        const matchesSearch =
            schedule.kereta.toLowerCase().includes(searchText.toLowerCase()) ||
            schedule.stasiunAwal.toLowerCase().includes(searchText.toLowerCase()) ||
            schedule.stasiunAkhir.toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus = !statusFilter || schedule.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        const colors = {
            'Aktif': 'success',
            'Nonaktif': 'error',
            'Terjadwal': 'processing',
        };
        return colors[status] || 'default';
    };

    const handleEdit = (record) => {
        setSelectedSchedule(record);
        form.setFieldsValue({
            waktuKeberangkatan: dayjs(record.waktuKeberangkatan, 'HH:mm'),
            status: record.status,
        });
        setIsEditModalOpen(true);
    };

    const handleViewDetail = (record) => {
        setSelectedSchedule(record);
        setIsDetailModalOpen(true);
    };

    const handleEditSubmit = (values) => {
        console.log('Edit schedule:', {
            ...selectedSchedule,
            waktuKeberangkatan: values.waktuKeberangkatan.format('HH:mm'),
            status: values.status,
        });
        setIsEditModalOpen(false);
        form.resetFields();
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: '10%',
        },
        {
            title: 'Kereta',
            dataIndex: 'kereta',
            key: 'kereta',
            width: '15%',
        },
        {
            title: 'Stasiun Awal',
            dataIndex: 'stasiunAwal',
            key: 'stasiunAwal',
            width: '12%',
        },
        {
            title: 'Stasiun Akhir',
            dataIndex: 'stasiunAkhir',
            key: 'stasiunAkhir',
            width: '12%',
        },
        {
            title: 'Waktu Keberangkatan',
            dataIndex: 'waktuKeberangkatan',
            key: 'waktuKeberangkatan',
            width: '13%',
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
            width: '16%',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    >
                        Edit
                    </Button>
                    <Button
                        type="default"
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => handleViewDetail(record)}
                    >
                        Lihat
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Manajemen Jadwal</h3>

            {/* Filters */}
            <Row gutter={[16, 16]} className="mb-6">
                <Col xs={24} sm={12}>
                    <Input
                        placeholder="Cari berdasarkan nama kereta atau stasiun..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="w-full"
                    />
                </Col>
                <Col xs={24} sm={12}>
                    <Select
                        placeholder="Filter berdasarkan status"
                        value={statusFilter}
                        onChange={setStatusFilter}
                        allowClear
                        style={{ width: '100%' }}
                        options={[
                            { label: 'Aktif', value: 'Aktif' },
                            { label: 'Nonaktif', value: 'Nonaktif' },
                            { label: 'Terjadwal', value: 'Terjadwal' },
                        ]}
                    />
                </Col>
            </Row>

            {/* Table */}
            <Table
                columns={columns}
                dataSource={filteredData}
                pagination={{
                    pageSize: 10,
                    showSizeChanger: false,
                    showQuickJumper: true,
                }}
                bordered
                size="middle"
            />

            {/* Edit Modal */}
            <Modal
                title="Edit Jadwal"
                open={isEditModalOpen}
                onOk={() => form.submit()}
                onCancel={() => {
                    setIsEditModalOpen(false);
                    form.resetFields();
                }}
                okText="Simpan"
                cancelText="Batal"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleEditSubmit}
                >
                    <Form.Item label="ID Jadwal" className="mb-4">
                        <div className="text-slate-600">{selectedSchedule?.id}</div>
                    </Form.Item>
                    <Form.Item label="Kereta" className="mb-4">
                        <div className="text-slate-600">{selectedSchedule?.kereta}</div>
                    </Form.Item>
                    <Form.Item label="Rute" className="mb-4">
                        <div className="text-slate-600">
                            {selectedSchedule?.stasiunAwal} → {selectedSchedule?.stasiunAkhir}
                        </div>
                    </Form.Item>
                    <Form.Item
                        name="waktuKeberangkatan"
                        label="Waktu Keberangkatan"
                        rules={[{ required: true, message: 'Pilih waktu keberangkatan' }]}
                    >
                        <TimePicker format="HH:mm" />
                    </Form.Item>
                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true, message: 'Pilih status' }]}
                    >
                        <Select
                            options={[
                                { label: 'Aktif', value: 'Aktif' },
                                { label: 'Nonaktif', value: 'Nonaktif' },
                                { label: 'Terjadwal', value: 'Terjadwal' },
                            ]}
                        />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Detail Modal */}
            <Modal
                title="Detail Jadwal"
                open={isDetailModalOpen}
                onCancel={() => setIsDetailModalOpen(false)}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Tutup
                    </Button>,
                ]}
            >
                {selectedSchedule && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-slate-500">ID Jadwal</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.id}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Kereta</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.kereta}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Stasiun Awal</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.stasiunAwal}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Stasiun Akhir</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.stasiunAkhir}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Waktu Keberangkatan</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.waktuKeberangkatan}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Durasi Perjalanan</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.durasi}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Kapasitas</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.kapasitas} kursi</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Kursi Tersedia</p>
                                <p className="font-semibold text-slate-800">{selectedSchedule.tersedia} kursi</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-sm text-slate-500">Status</p>
                                <Tag color={getStatusColor(selectedSchedule.status)} className="mt-1">
                                    {selectedSchedule.status}
                                </Tag>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default SchedulesTableStaf;
