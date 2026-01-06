import { Button, Col, DatePicker, Flex, Input, InputNumber, message, Modal, Pagination, Row } from "antd";
import Config from "./Config.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

export default function FilterTicket() {
    let [data, setData] = useState({
        departure_station: null,
        arrival_station: null,
        passenger_count: 1,
        date: null
    })

    // State untuk Departure Station
    let [OpenDeparture, setOpenDeparture] = useState(false)
    let [LoadingDeparture, setLoadingDeparture] = useState(false)
    let [StationListDeparture, setStationListDeparture] = useState([])
    let [SearchDeparture, setSearchDeparture] = useState('')
    let [PageDeparture, setPageDeparture] = useState(1)
    let [SelectedDeparture, setSelectedDeparture] = useState(null)
    let [PgDeparture, setPgDeparture] = useState(null)

    // State untuk Arrival Station
    let [OpenArrival, setOpenArrival] = useState(false)
    let [LoadingArrival, setLoadingArrival] = useState(false)
    let [StationListArrival, setStationListArrival] = useState([])
    let [SearchArrival, setSearchArrival] = useState('')
    let [PageArrival, setPageArrival] = useState(1)
    let [SelectedArrival, setSelectedArrival] = useState(null)
    let [PgArrival, setPgArrival] = useState(null)

    // Request untuk Departure Station
    let requestDepartureStation = async () => {
        setLoadingDeparture(true)
        let get = await axios.get(`/stations/list?q=${SearchDeparture}${data.arrival_station ? `&withoutId=${data.arrival_station}` : ""}&page=${PageDeparture}`)
        if (get.status == 200) {
            let respond = get.data
            setStationListDeparture(respond.data)
            setPgDeparture({
                offset: respond.offset,
                page: respond.page,
                page_size: respond.page_size,
                total: respond.total
            })
        } else {
            message.error("Gagal mengambil data stasiun")
        }
        setLoadingDeparture(false)
    }

    // Request untuk Arrival Station
    let requestArrivalStation = async () => {
        setLoadingArrival(true)
        let get = await axios.get(`/stations/list?q=${SearchArrival}${data.departure_station ? `&withoutId=${data.departure_station}` : ""}&page=${PageArrival}`)
        if (get.status == 200) {
            let respond = get.data
            setStationListArrival(respond.data)
            setPgArrival({
                offset: respond.offset,
                page: respond.page,
                page_size: respond.page_size,
                total: respond.total
            })
        } else {
            message.error("Gagal mengambil data stasiun")
        }
        setLoadingArrival(false)
    }

    useEffect(() => {
        if (OpenDeparture) {
            requestDepartureStation()
        }
    }, [SearchDeparture, PageDeparture, data.arrival_station, OpenDeparture])

    useEffect(() => {
        if (OpenArrival) {
            requestArrivalStation()
        }
    }, [SearchArrival, PageArrival, data.departure_station, OpenArrival])

    let handleSubmit = () => {
        if (!data.departure_station) {
            message.error("Pilih stasiun keberangkatan terlebih dahulu")
            return
        }
        if (!data.arrival_station) {
            message.error("Pilih stasiun tiba terlebih dahulu")
            return
        }
        if (!data.passenger_count || data.passenger_count < 1) {
            message.error("Jumlah penumpang minimal 1")
            return
        }
        if (!data.date) {
            message.error("Pilih tanggal keberangkatan terlebih dahulu")
            return
        }

        let formattedDate = dayjs(data.date).format('YYYY-MM-DD')

        window.location.href = `/user/ticket/search?departure=${data.departure_station}&arrival=${data.arrival_station}&passengers=${data.passenger_count}&date=${formattedDate}`
    }

    return (
        <Config>
            <div className={'w-full bg-white p-5 rounded-2xl shadow-lg shadow-black/5'}>
                <Row gutter={[16, 16]}>
                    <Col span={7}>
                        <label className={'text-base text-slate-600 block mb-1.5'}>Stasiun Keberangkatan</label>
                        <div
                            className={'h-[40px] rounded-lg w-full border border-slate-300 hover:border-primary cursor-pointer flex items-center px-4'}
                            onClick={() => setOpenDeparture(true)}>
                            <p className={`${SelectedDeparture ? "text-black" : "text-slate-400"}`}>
                                {SelectedDeparture ? `${SelectedDeparture.name} (${SelectedDeparture.code})` : "Pilih Stasiun"}
                            </p>
                        </div>
                        <Modal
                            open={OpenDeparture}
                            onCancel={() => setOpenDeparture(false)}
                            footer={null}
                            width={800}
                            title={"Pilih Stasiun Keberangkatan"}
                        >
                            <Input.Search
                                size={'large'}
                                onSearch={(value) => {
                                    setSearchDeparture(value)
                                    setPageDeparture(1)
                                }}
                                allowClear={true}
                                placeholder={"Cari stasiun berdasarkan nama"}
                                onClear={() => {
                                    setSearchDeparture('')
                                    setPageDeparture(1)
                                }}
                            />
                            <div className={'my-5 grid grid-cols-2 gap-5'}>
                                {
                                    StationListDeparture?.map((station) => {
                                        return (
                                            <div
                                                key={station.id}
                                                className={'p-3 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center justify-between border border-slate-200'}
                                                onClick={() => {
                                                    setOpenDeparture(false)
                                                    setSelectedDeparture(station)
                                                    setData({ ...data, departure_station: station.id })
                                                }}
                                            >
                                                <Flex align={'center'} gap={10}>
                                                    <img src={station?.image} className={'w-15 h-15 rounded-xl'}
                                                        alt="" />
                                                    <p className={'text-base font-medium'}>{station.name} ({station.code})</p>
                                                </Flex>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            <Flex justify={'end'}>
                                {
                                    PgDeparture &&
                                    <Pagination
                                        defaultCurrent={PgDeparture?.page}
                                        defaultPageSize={PgDeparture?.page_size}
                                        total={PgDeparture?.total}
                                        onChange={(page) => setPageDeparture(page)}
                                        showSizeChanger={false}
                                    />
                                }
                            </Flex>
                        </Modal>
                    </Col>
                    <Col span={7}>
                        <label className={'text-base text-slate-600 block mb-1.5'}>Stasiun Tiba</label>
                        <div
                            className={'h-[40px] rounded-lg w-full border border-slate-300 hover:border-primary cursor-pointer flex items-center px-4'}
                            onClick={() => setOpenArrival(true)}>
                            <p className={`${SelectedArrival ? "text-black" : "text-slate-400"}`}>
                                {SelectedArrival ? `${SelectedArrival.name} (${SelectedArrival.code})` : "Pilih Stasiun"}
                            </p>
                        </div>
                        <Modal
                            open={OpenArrival}
                            onCancel={() => setOpenArrival(false)}
                            footer={null}
                            width={800}
                            title={"Pilih Stasiun Tiba"}
                        >
                            <Input.Search
                                size={'large'}
                                onSearch={(value) => {
                                    setSearchArrival(value)
                                    setPageArrival(1)
                                }}
                                allowClear={true}
                                placeholder={"Cari stasiun berdasarkan nama"}
                                onClear={() => {
                                    setSearchArrival('')
                                    setPageArrival(1)
                                }}
                            />
                            <div className={'my-5 grid grid-cols-2 gap-5'}>
                                {
                                    StationListArrival?.map((station) => {
                                        return (
                                            <div
                                                key={station.id}
                                                className={'p-3 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center justify-between border border-slate-200'}
                                                onClick={() => {
                                                    setOpenArrival(false)
                                                    setSelectedArrival(station)
                                                    setData({ ...data, arrival_station: station.id })
                                                }}
                                            >
                                                <Flex align={'center'} gap={10}>
                                                    <img src={station?.image} className={'w-15 h-15 rounded-xl'}
                                                        alt="" />
                                                    <p className={'text-base font-medium'}>{station.name} ({station.code})</p>
                                                </Flex>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            <Flex justify={'end'}>
                                {
                                    PgArrival &&
                                    <Pagination
                                        defaultCurrent={PgArrival?.page}
                                        defaultPageSize={PgArrival?.page_size}
                                        total={PgArrival?.total}
                                        onChange={(page) => setPageArrival(page)}
                                        showSizeChanger={false}
                                    />
                                }
                            </Flex>
                        </Modal>
                    </Col>
                    <Col span={4}>
                        <label className={'text-base text-slate-600 block mb-1.5'}>Jumlah Penumpang</label>
                        <InputNumber
                            mode={'spinner'}
                            size={'large'}
                            min={1}
                            max={5}
                            value={data.passenger_count}
                            onChange={(value) => setData({ ...data, passenger_count: value })}
                            className={'w-full'}
                        />
                    </Col>
                    <Col span={6} className={'space-y-1.5!'}>
                        <label className={'text-base text-slate-600 block mb-1.5'}>Tanggal</label>
                        <DatePicker
                            size={'large'}
                            className={'w-full'}
                            value={data.date ? dayjs(data.date) : null}
                            onChange={(date) => setData({ ...data, date: date ? date.toDate() : null })}
                            format={'DD MMMM YYYY'}
                            placeholder={'Pilih tanggal'}
                            disabledDate={(current) => current && current < dayjs().startOf('day')}
                        />
                    </Col>
                    <Col span={24}>
                        <Flex justify={'end'}>
                            <Button
                                type={'primary'}
                                size={'large'}
                                onClick={handleSubmit}
                            >
                                Cari Tiket
                            </Button>
                        </Flex>
                    </Col>
                </Row>
            </div>
        </Config>
    )
}