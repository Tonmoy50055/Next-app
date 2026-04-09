export default function Reviews() {
  return (
    <div className='flex flex-col h-[50vh] items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-6 drop-shadow-xl mx-auto mb-10'>
      <p className='text-2xl md:text-3xl text-gray-700 font-bold uppercase'>
        No Reviews
      </p>
      <p className='text-gray-900 text-lg mt-2 text-center max-w-md'>
        Be the first to share your travel experience with this destination! Your
        insights will help fellow travelers make informed decisions.
      </p>
      {/* <button className='mt-6 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300'>
        Write a Review
      </button> */}
    </div>
  )
}
