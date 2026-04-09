import { Card, Tag, Button, Space } from 'antd';
import { ClockCircleOutlined, EnvironmentOutlined, ThunderboltFilled } from '@ant-design/icons';
import Link from 'next/link';
import { TravelPackage } from '../dashboard/package/type';

interface TourPackageCardProps {
    data: TravelPackage;
}

const TourPackageCard = ({ data }: TourPackageCardProps) => {

    return (
        <Card
            className="mb-4 overflow-hidden border-gray-100! hover:shadow-md transition-shadow duration-300"
            styles={{ body: { padding: 0 } }}
            variant='outlined'
        >
            <div className="flex flex-col md:flex-row">
                <div className="relative w-full md:w-1/3 h-48 md:h-auto">
                    <div className='w-full md:w-52 h-full'>
                        <img
                            src={data?.attachments[0]}
                            alt={data?.title}
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                    {true && (
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-blue-600 flex items-center gap-1 shadow-sm">
                            <ThunderboltFilled className="text-yellow-500" /> INSTANT CONFIRMATION
                        </div>
                    )}
                </div>

                <div className="flex-1 p-y-4 p-3 md:p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Tag color="blue" className="bg-blue-50! text-blue-500! border-none! rounded! px-2! py-0.5! text-xs! font-medium!">
                                {data?.packageType}
                            </Tag>
                        </div>

                        <p className="font-bold text-lg mb-2 text-secondary font-murecho">
                            {data?.title}
                        </p>

                        <Space className="flex items-center flex-wrap text-gray-500 text-sm! mb-4 mt-2" size="middle">
                            <span className="flex items-center gap-1">
                                <EnvironmentOutlined /> {data?.places?.join(" , ") || '--'}
                            </span>
                            <span className="flex items-center gap-1">
                                <ClockCircleOutlined /> {data?.duration}
                            </span>
                        </Space>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1 italic">{data?.country}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="italic">Flexible Date</span>
                    </div>
                </div>

                <div className="w-full md:w-1/4 p-4 md:p-6 bg-white md:bg-gray-50/50 border-t md:border-t-0 md:border-l border-gray-100 flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end">

                    {data?.startPrice ?
                        <div className="text-right mb-4">
                            <p className="block text-xs text-gray-500 mb-1">Starts from</p>
                            {/* {data?.startPrice && data?.discountedPrice && (
                            <p className="text-xs line-through text-gray-400 block">
                                BDT {data?.startPrice.toLocaleString()}
                            </p>
                        )} */}
                            <div className="flex items-baseline justify-end gap-1">
                                <span className="text-xs font-bold text-gray-800">BDT</span>
                                <span className="text-2xl font-bold text-blue-600">
                                    {data?.startPrice.toLocaleString()}
                                </span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1 block">per person</p>
                        </div>
                        :
                        <div className="text-right mb-4">
                            <p className="block text-xs text-gray-500 mb-1">Starts from</p>

                            <div className="flex flex-col items-center">
                                <span className="text-xs font-bold text-gray-800">BDT</span>
                                <span className="text-2xl font-bold text-blue-600">
                                    -
                                </span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1 block">per person</p>
                        </div>
                    }

                    <Link href={`/package-details/${data?.id}`}>
                        <Button
                            type="primary"
                            size="large"
                            className="w-full! bg-[#00026E]! font-semibold! mt-8!"
                        >
                            View Details
                        </Button>
                    </Link>
                </div>
            </div>
        </Card>
    );
};

export default TourPackageCard;