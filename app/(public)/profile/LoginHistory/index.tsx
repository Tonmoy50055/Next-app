export default function LoginHistory() {
  return (
    <div className='flex flex-col items-center justify-center h-full mt-7 md:mt-0'>
      <p className='text-xl md:text-3xl text-gray-700 font-bold mb-3'>
        No History Found
      </p>
      <p className='text-gray-900 text-sm md:text-lg text-center max-w-sm'>
        Your login activity will appear here once you start using your account.
      </p>
    </div>
  );
}
