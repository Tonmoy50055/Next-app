import { Segmented, Empty } from 'antd';
import { FaPlane, FaHotel, FaPassport, FaSimCard } from 'react-icons/fa';

const MyBooking = () => {
  const options = [
    { label: 'Flight Booking', value: 'flight', icon: <FaPlane /> },
    { label: 'Hotel Booking', value: 'hotel', icon: <FaHotel /> },
    { label: 'Visa Booking', value: 'visa', icon: <FaPassport /> },
    { label: 'eSim Booking', value: 'esim', icon: <FaSimCard /> },
  ];

  return (
    <div className='w-full text-base'>
      <Segmented
        block
        options={options.map((option) => ({
          label: (
            <div className='flex items-center justify-center space-x-2 py-3 text-xs md:text-base'>
              {option.icon}
              <span>{option.label}</span>
            </div>
          ),
          value: option.value,
        }))}
        defaultValue='flight'
        className='w-full mb-6'
      />
      <div className='flex flex-col items-center mt-10'>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <div className='text-center'>
              <h2 className='text-lg font-semibold text-gray-800'>Sorry!</h2>
              <p className='text-gray-600'>No Flight Booking History Found</p>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default MyBooking;
