import {
    UserOutlined,
    HomeOutlined,
    CoffeeOutlined,
    InfoCircleOutlined,
    EnvironmentOutlined,
    StarFilled
} from '@ant-design/icons'

export const HotelCard = ({ city, hotelDetails }: { city: string[], hotelDetails: string[] }) => {
    const [hotelName, occupancy, duration, mealPlan, starRating, refundPolicy] = hotelDetails

    return (
        <div className="flex-1 bg-white border border-gray-100 rounded-lg p-5">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5 text-[#00026E] font-semibold text-xs">
                    <EnvironmentOutlined className="text-xs" />
                    <span>{city?.join(' , ')}</span>
                </div>
                <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-full">
                    <StarFilled className="text-yellow-500! text-[10px]" />
                    <span className="text-xs font-bold text-yellow-700">{starRating} Star</span>
                </div>
            </div>

            <h3 className="text-base font-bold text-secondary transition-colors duration-300 leading-tight">
                {hotelName}
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Occupancy</span>
                    <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <UserOutlined className="text-blue-500!" />
                        <span>{occupancy}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Stay</span>
                    <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <HomeOutlined className="text-blue-500!" />
                        <span>{duration}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Meals</span>
                    <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <CoffeeOutlined className="text-blue-500!" />
                        <span>{mealPlan}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Policy</span>
                    <div className="flex items-center gap-2 text-red-400 text-sm font-bold">
                        <InfoCircleOutlined />
                        <span>{refundPolicy}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};