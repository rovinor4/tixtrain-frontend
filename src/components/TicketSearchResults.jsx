import { Button, Card, Select, Spin, message, Empty, Space, Flex } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";
import Config from "./Config.jsx";

export default function TicketSearchResults() {
    const [loading, setLoading] = useState(true);
    const [tickets, setTickets] = useState([]);
    const [filterClass, setFilterClass] = useState(null);
    const [searchParams, setSearchParams] = useState({
        departure_station: null,
        arrival_station: null,
        departure_date: null,
        count_passenger: null
    });

    useEffect(() => {
        // Get URL parameters
        const params = new URLSearchParams(window.location.search);
        const departure = params.get('departure');
        const arrival = params.get('arrival');
        const date = params.get('date');
        const passengers = params.get('passengers');

        if (departure && arrival && date && passengers) {
            setSearchParams({
                departure_station: departure,
                arrival_station: arrival,
                departure_date: date,
                count_passenger: passengers
            });
            fetchTickets(departure, arrival, date, passengers, null);
        } else {
            message.error("Parameter pencarian tidak lengkap");
            setLoading(false);
        }
    }, []);

    const fetchTickets = async (departure, arrival, date, passengers, classFilter) => {
        setLoading(true);
        try {
            let url = `/tickets/find?departure_station=${departure}&arrival_station=${arrival}&departure_date=${date}&count_passenger=${passengers}`;

            if (classFilter) {
                url += `&classes=${classFilter}`;
            }

            const response = await axios.get(url);

            if (response.status === 200) {
                setTickets(response.data.data || []);
            } else {
                message.error("Gagal mengambil data tiket");
            }
        } catch (error) {
            console.error("Error fetching tickets:", error);
            message.error("Terjadi kesalahan saat mengambil data tiket");
            setTickets([]);
        }
        setLoading(false);
    };

    const handleClassFilterChange = (value) => {
        setFilterClass(value);
        fetchTickets(
            searchParams.departure_station,
            searchParams.arrival_station,
            searchParams.departure_date,
            searchParams.count_passenger,
            value
        );
    };

    return (
        <Config>
            <div className="grid grid-cols-[500px_1fr] gap-5">
                {/* Sidebar Filter */}
                <div className="bg-white shadow-lg shadow-black/5 p-5 rounded-xl h-fit sticky top-5">
                    <a href="/user/" className="mb-5 block">
                        <Button size="large">
                            Kembali ke Pencarian
                        </Button>
                    </a>

                    <p className="text-lg font-medium mb-3">Filter Kelas Kereta</p>
                    <Select
                        size="large"
                        className="w-full"
                        placeholder="Semua Kelas"
                        allowClear
                        value={filterClass}
                        onChange={handleClassFilterChange}
                        options={[
                            { value: 'Ekonomi', label: 'Ekonomi' },
                            { value: 'Bisnis', label: 'Bisnis' },
                            { value: 'Eksekutif', label: 'Eksekutif' }
                        ]}
                    />

                    <div className="mt-5 p-3 bg-slate-50 rounded-lg">
                        <p className="text-sm text-slate-600 mb-2">Info Pencarian:</p>
                        <p className="text-xs text-slate-500">Tanggal: {searchParams.departure_date}</p>
                        <p className="text-xs text-slate-500">Penumpang: {searchParams.count_passenger} orang</p>
                    </div>
                </div>

                {/* Results */}
                <div className="space-y-4">
                    {
                        loading &&
                        <div className="bg-white shadow-lg shadow-black/5 p-20 rounded-xl flex justify-center items-center">
                            <Spin size="large" />
                        </div>
                    }

                    {
                        (!loading && (tickets?.schedule_groups?.length === 0 || tickets?.schedule_groups === null)) &&
                        <div className="bg-white shadow-lg shadow-black/5 p-10 rounded-xl">
                            <Empty description="Tidak ada tiket yang tersedia" />
                        </div>
                    }
                    {(!loading && tickets?.schedule_groups?.length > 0) && (
                        tickets?.schedule_groups?.map((ticket) => (
                            <Card
                                key={ticket.schedule_group_id}
                                className="shadow-lg shadow-black/5"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center gap-5">
                                        <Flex align="center" gap={10}>
                                            <i className="icon-[streamline-color--ticket-1-flat] size-5" />
                                            <h3 className="text-lg font-semibold">{ticket.train.name} ({ticket.train.code})</h3>
                                        </Flex>
                                        <p className="text-sm text-slate-500">{ticket.name}</p>
                                    </div>

                                    <div className="flex justify-between items-center border-y border-slate-200 py-3">
                                        <div>
                                            <p className="text-sm text-slate-500">Keberangkatan</p>
                                            <p className="text-base font-semibold">{tickets?.station_departure?.name}</p>
                                            <hr className="border-slate-200 my-2" />
                                            <p className="text-base text-primary">{ticket.departure_time}</p>
                                        </div>
                                        <i className="icon-[solar--arrow-right-outline] size-8 text-primary" />
                                        <div className="text-right">
                                            <p className="text-sm text-slate-500">Kedatangan</p>
                                            <p className="text-base font-semibold">{tickets?.station_arrival?.name}</p>
                                            <hr className="border-slate-200 my-2" />
                                            <p className="text-base text-primary">{ticket.arrival_time}</p>
                                        </div>
                                    </div>

                                    <Flex justify="space-between" align="end">
                                        <div>
                                            <p className="font-medium mb-2 text-base">Kelas Tersedia:</p>
                                            <Space>
                                                {ticket?.class?.map((cls, index) => (
                                                    <div
                                                        key={index}
                                                        className="border border-slate-200 rounded-lg py-2 px-4 bg-slate-50"
                                                    >
                                                        <p className="text-sm font-medium">{cls}</p>
                                                    </div>
                                                ))}
                                            </Space>
                                        </div>
                                        <Space>
                                            <p className="text-sm">Sisa Kuota</p>
                                            <Button type="primary" size="large">Pilih Tiket</Button>
                                        </Space>
                                    </Flex>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </Config>
    );
}
