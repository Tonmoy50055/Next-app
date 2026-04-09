'use client'

import { useState } from "react"
import { FaFilter } from "react-icons/fa6"
import { Sheet } from 'react-modal-sheet'
import { Checkbox, Slider, Typography, Divider, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const TourFilterBottomSheet = ({ packages }: { packages: [] }) => {
    const [open, setOpen] = useState(false)
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);

    const onPriceChange = (value: number | number[]) => {
        if (Array.isArray(value)) {
            setPriceRange(value as [number, number]);
        }
    };

    const categories = [
        {
            title: 'Activity Type',
            options: ['Day Trip', 'Water Sports', 'Adventure', 'Sightseeing'],
        },
        {
            title: 'Duration',
            options: ['Full Day', 'Half Day', 'Multi-day'],
        },
        {
            title: 'Star Rating',
            options: ['5 Star', '4 Star', '3 Star & below'],
        },
    ];

    return (
        <>
            <div className="fixed lg:hidden shadow bg-white top-16 left-0 w-full z-50 p-4 sm:px-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">{packages?.length} Tours Found</h2>
                    <div
                        onClick={() => setOpen(true)}
                        className="flex justify-center items-center gap-1 bg-prime text-white! px-3 py-1 rounded-full"
                    >
                        <FaFilter size={14} />
                        <p>Filter</p>
                    </div>
                </div>
            </div>

            <Sheet isOpen={open} onClose={() => setOpen(false)}>
                <Sheet.Container>
                    <Sheet.Header />
                    <Sheet.Content>
                        <div className="w-full px-5 sm:px-16">
                            <div className="flex justify-between items-center py-2 mb-5">
                                <Title level={5} className="m-0!">Filters</Title>
                                <Button
                                    type="link"
                                    icon={<ReloadOutlined className="text-xs" />}
                                    className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                                >
                                    Reset
                                </Button>
                            </div>
                            <div className="mb-6">
                                <Text strong className="block mb-4 text-gray-700">Price Range</Text>
                                <Slider
                                    range
                                    min={0}
                                    max={50000}
                                    value={priceRange}
                                    onChange={onPriceChange}
                                    trackStyle={[{ backgroundColor: '#1677ff' }]}
                                    handleStyle={[{ borderColor: '#1677ff' }, { borderColor: '#1677ff' }]}
                                />
                                <div className="flex justify-between mt-2">
                                    <div className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs">
                                        <span className="font-medium">{priceRange[0]} BDT</span>
                                    </div>
                                    <div className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs">
                                        <span className="font-medium">{priceRange[1]} BDT</span>
                                    </div>
                                </div>
                            </div>

                            {categories?.map((cat, index) => (
                                <div key={index}>
                                    <Divider className="my-4" />
                                    <div className="mb-4">
                                        <Text strong className="block mb-3 text-gray-700">{cat.title}</Text>
                                        <Checkbox.Group className="flex flex-col gap-3">
                                            {cat.options.map(option => (
                                                <Checkbox
                                                    key={option}
                                                    value={option}
                                                    className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                                                >
                                                    {option}
                                                </Checkbox>
                                            ))}
                                        </Checkbox.Group>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Sheet.Content>
                </Sheet.Container>
                <Sheet.Backdrop onTap={() => setOpen(false)} />
            </Sheet>
        </>
    )
}

export default TourFilterBottomSheet