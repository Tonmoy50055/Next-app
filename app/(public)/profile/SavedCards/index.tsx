import { Button } from 'antd';

export default function SavedCards() {
  return (
    <div className='flex flex-col items-center justify-center h-full mt-7 md:mt-0'>
      <p className='text-xl md:text-3xl text-gray-700 font-bold mb-3'>
        No Saved Cards
      </p>
      <p className='text-gray-900 text-sm md:text-lg text-center max-w-sm'>
        You haven't saved any cards yet. Once you add cards, they'll appear here
        for easy access.
      </p>
      <Button className='mt-6 '>Add a Card</Button>
    </div>
  );
}
