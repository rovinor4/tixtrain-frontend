import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { FileTextOutlined, EnvironmentOutlined, CalendarOutlined } from '@ant-design/icons';

const StafDashboard = () => {
    const stats = [
        {
            title: 'Total Tiket',
            value: '500.000',
            icon: <FileTextOutlined className="text-2xl" />,
            color: '#faad14',
        },
        {
            title: 'Total Stasiun',
            value: '45',
            icon: <EnvironmentOutlined className="text-2xl" />,
            color: '#13c2c2',
        },
        {
            title: 'Jadwal Aktif',
            value: '42',
            icon: <CalendarOutlined className="text-2xl" />,
            color: '#52c41a',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <Row gutter={[16, 16]}>
                {stats.map((stat, index) => (
                    <Col xs={24} sm={12} lg={8} key={index}>
                        <Card
                            className="shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                            bordered={false}
                            bodyStyle={{ padding: '20px' }}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">
                                        {stat.title}
                                    </p>
                                    <h2 className="text-2xl font-bold text-slate-800 mt-2">
                                        {stat.value}
                                    </h2>
                                </div>
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                                >
                                    {stat.icon}
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Quick Stats Info */}
            <Row gutter={[16, 16]}>
                <Col xs={24}>
                    <Card
                        className="shadow-md"
                        bordered={false}
                        title="Ringkasan Cepat"
                    >
                        <Row gutter={[16, 16]}>
                            <Col xs={24} sm={12}>
                                <div className="text-center p-4 bg-blue-50 rounded-lg">
                                    <h3 className="text-3xl font-bold text-primary">85%</h3>
                                    <p className="text-sm text-slate-600 mt-2">Tingkat Okupansi</p>
                                </div>
                            </Col>
                            <Col xs={24} sm={12}>
                                <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <h3 className="text-3xl font-bold text-green-600">1.200</h3>
                                    <p className="text-sm text-slate-600 mt-2">Tiket Terjual Hari Ini</p>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default StafDashboard;
