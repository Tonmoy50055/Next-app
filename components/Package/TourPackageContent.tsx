import { Tabs, Collapse, Divider, Timeline, Tag } from 'antd';
import { InfoCircleOutlined, DollarCircleFilled, TeamOutlined } from '@ant-design/icons';
import { TravelPackage } from '../dashboard/package/type';
import { HotelCard } from './HotelCard';
import BookingComponent from './BookingComponent';
import ConsultationCard from './ConsultationCard';

interface TourProps {
    data: TravelPackage;
}

const TourPackageContent = ({ data }: TourProps) => {
    const timelineItems = data?.itinerary?.map((item, index) => {
        const [day, description] = item.split(" / ");

        return {
            icon: (
                <span className="bg-[#00026E] text-white rounded-full w-5! p-4 h-5 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                </span>
            ),
            content: (
                <div className="pb-4 ml-2">
                    <p className="block mb-1 -mt-1 font-bold text-base">{day?.trim()}</p>
                    <p className="text-gray-600!">
                        {description?.trim()}
                    </p>
                </div>
            ),
        };
    });

    const detailsItems = [
        {
            key: '1',
            label: <span className="font-bold text-[16px] text-[#00026E] select-none">Itinerary & Tour Preview</span>,
            children: (
                <div className="px-2">
                    <Timeline
                        mode="start"
                        items={timelineItems}
                    />
                </div>
            ),
        },
        {
            key: '2',
            label: <span className="font-bold text-[16px] text-[#00026E] select-none">Hotel Details</span>,
            children: (
                <div className="w-full mb-3">
                    <HotelCard
                        city={data?.places}
                        hotelDetails={data?.hotelDetails}
                    />
                </div>
            ),
        },
        {
            key: '3',
            label: <span className="font-bold text-[16px] text-[#00026E] select-none">Includes & Excludes</span>,
            children: (
                <div className="grid grid-cols-1 gap-3">
                    <div className="border border-gray-200 p-4 rounded-lg">
                        <p className="block mb-3 font-bold uppercase text-xs tracking-wider">Includes</p>
                        <ul className="space-y-2 text-gray-600 list-none p-0">
                            {data?.inclusions?.map((item) => <li className="flex items-start gap-2 text-sm font-medium">
                                <span className='text-green-700'>✓</span> {item}
                            </li>)}
                        </ul>
                    </div>
                    <div className="border border-gray-200 p-4 rounded-lg">
                        <p className="block font-bold mb-3 uppercase text-xs tracking-wider">Excludes</p>
                        <ul className="space-y-2 text-gray-600 list-none p-0">
                            {data?.exclusions?.map((item) => <li className="flex items-start gap-2 text-sm font-medium">
                                <span className='text-red-700'>✕</span> {item}
                            </li>)}
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            key: '4',
            label: <span className="font-bold text-[16px] text-[#00026E] select-none">Booking Terms & Policy</span>,
            children: (<BookingComponent bookingTerms={data?.bookingTerms} />),
        },
        {
            key: '5',
            label: <span className="font-bold text-[16px] text-[#00026E] select-none">Commercial Proposal</span>,
            children: (
                <div className="bg-white border border-blue-100 rounded-sm overflow-hidden shadow-sm">
                    <div className="bg-blue-50/50 px-6 py-4 flex justify-between items-center border-b border-blue-100">
                        <div className="flex items-center gap-2">
                            <DollarCircleFilled className="text-[#00026E]! text-lg!" />
                            <span className="font-bold text-gray-700 uppercase tracking-tight text-xs">Estimate Quote</span>
                        </div>
                        <Tag color="processing" className="m-0! rounded-full! px-3!">Land Package</Tag>
                    </div>

                    <div className="p-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            {data?.commercialProposal?.[0] ?
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <TeamOutlined className="text-gray-400" />
                                        <p className="text-gray-500 text-sm">
                                            Base price for group | Size: {data?.commercialProposal[1]}
                                        </p>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-gray-400 text-sm font-medium">BDT</span>
                                        <span className="text-4xl font-black text-[#00026E] tracking-normal">
                                            {data?.commercialProposal?.[0]
                                                ? Number(data.commercialProposal[0]).toLocaleString()
                                                : "0"}
                                        </span>
                                        <span className="text-gray-400 text-sm ml-1">/ per person</span>
                                    </div>
                                </div>
                                :
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold text-[#00026E]">
                                        Price On Request
                                    </span>
                                    <span className="text-xs mt-1 text-blue-600 cursor-pointer">
                                        Contact for price
                                    </span>
                                </div>
                            }
                        </div>


                        {data?.note &&
                            <>
                                <Divider className="my-6 border-gray-100" />
                                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-gray-100 italic text-gray-600">
                                    <InfoCircleOutlined className="text-blue-500!" />
                                    <p>{data?.note}</p>
                                </div>
                            </>
                        }
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="w-full bg-white mt-4 p-4 rounded-lg">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-2/3">
                    <Tabs
                        defaultActiveKey="1"
                        className="custom-tabs"
                        items={[
                            {
                                key: '1',
                                label: <span className="px-4 py-2 text-base font-medium">Details</span>,
                                children: (
                                    <div className="py-4">
                                        <p className='text-xl font-semibold text-gray-700'>Description</p>
                                        <div
                                            dangerouslySetInnerHTML={{ __html: data?.overview }}
                                            className="text-gray-700 text-wrap leading-relaxed mt-2"
                                        />

                                        <Divider />

                                        <Collapse
                                            ghost
                                            expandIconPlacement="end"
                                            className="bg-white"
                                            defaultActiveKey={['1']}
                                            items={detailsItems}
                                        />
                                    </div>
                                ),
                            }
                        ]}
                    />
                </div>

                <div className="w-full lg:w-1/3 mt-10">
                    <div className="sticky top-6">
                        <ConsultationCard packageData={data} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourPackageContent;