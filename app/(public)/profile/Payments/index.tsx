import { Empty } from 'antd';

export default function Payment() {
  return (
    <div>
      <div className='flex flex-col items-center mt-10'>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <div className='text-center'>
              <h2 className='text-lg font-semibold text-gray-800'>
                Auch, Sorry!
              </h2>
              <p className='text-gray-600'>
                No Flight Booking Payment(s) History Found
              </p>
            </div>
          }
        />
      </div>
    </div>
  );
}
