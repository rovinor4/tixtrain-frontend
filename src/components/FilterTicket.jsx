import {Button, Checkbox, Col, DatePicker, Flex, InputNumber, Row, Select} from "antd";

export default function Home() {
    return (
        <>
            <div className={'w-full h-[600px] relative overflow-hidden rounded-4xl flex justify-center items-end'}>
                <img src={"/background.webp"} className={'absolute top-0 left-0 w-full h-full object-cover'}/>
                <div
                    className={'bg-linear-to-b from-black/40 to-primary w-full h-full absolute top-0 left-0 z-1'}/>
                <div className={'relative z-2 w-full p-10 space-y-5'}>
                    <p className={'text-4xl font-semibold text-white'}>Pemesanan Tiket Kereta Api</p>
                    <div className={'w-full bg-white p-5 rounded-2xl shadow-lg shadow-black/5'}>
                        <Row gutter={[16, 16]}>
                            <Col span={7}>
                                <label className={'text-base text-slate-600 block mb-1.5'}>Stasiun Keberangkatan</label>
                                <Select
                                    size={'large'}
                                    className={'w-full'}
                                    showSearch={{optionFilterProp: 'label'}}
                                    placeholder="Select a person"
                                    options={[
                                        {
                                            value: 'jack',
                                            label: 'Jack',
                                        },
                                        {
                                            value: 'lucy',
                                            label: 'Lucy',
                                        },
                                        {
                                            value: 'tom',
                                            label: 'Tom',
                                        },
                                    ]}
                                />
                            </Col>
                            <Col span={7}>
                                <label className={'text-base text-slate-600 block mb-1.5'}>Stasiun Tiba</label>
                                <Select
                                    size={'large'}
                                    className={'w-full'}
                                    showSearch={{optionFilterProp: 'label'}}
                                    placeholder="Select a person"
                                    options={[
                                        {
                                            value: 'jack',
                                            label: 'Jack',
                                        },
                                        {
                                            value: 'lucy',
                                            label: 'Lucy',
                                        },
                                        {
                                            value: 'tom',
                                            label: 'Tom',
                                        },
                                    ]}
                                />
                            </Col>
                            <Col span={4}>
                                <label className={'text-base text-slate-600 block mb-1.5'}>Jumlah Penumpang</label>
                                <InputNumber mode={'spinner'} size={'large'}/>
                            </Col>
                            <Col span={6} className={'space-y-1.5!'}>
                                <label className={'text-base text-slate-600 block mb-1.5'}>Tanggal</label>
                                <DatePicker size={'large'} className={'w-full'}/>
                                <DatePicker.RangePicker size={'large'} className={'w-full'}/>
                                <Checkbox>Pulang Pergi</Checkbox>
                            </Col>
                            <Col span={24}>
                                <Flex justify={'end'}>
                                    <Button type={'primary'} size={'large'}>Cari Tiket</Button>
                                </Flex>
                            </Col>
                        </Row>
                    </div>
                </div>
            </div>
        </>
    )
}