'use client'
import { useRouter } from 'next/navigation'
import { IoIosSearch } from 'react-icons/io'
import PackSelectInput from '../Form/PackSelectInput'
import { TravelPackage } from '../dashboard/package/type'
import { message } from 'antd'

const SearchBox: React.FC<{ allPackages: TravelPackage[] }> = ({
  allPackages,
}) => {
  const router = useRouter()
  // const [selectedValue, setSelectedValue] = useState<TravelPackage | null>(null)

  const handleChange = (value: TravelPackage) => {
    if (value) {
      router.push(`/package-details/${value?.id}`)
    }else{
      message.warning("Please select a package!")
    }

    // const foundPackage = allPackages.find(
    //   (pack: TravelPackage) =>
    //     pack.packageType.toLowerCase() === value.toLowerCase(),
    // )

    // if (foundPackage?.id) {
    //   setSelectedValue(foundPackage.packageType)
    // } else {
    //   setSelectedValue(value)
    // }
  }

  const handleSearch = () => {
    // if (selectedValue) {
    //   router.push(`/offer-package/${selectedValue}`)
    //   const foundPackage = allPackages.find(
    //     (pack: TravelPackage) =>
    //       pack.id.toString() === selectedValue.toString(),
    //   )
    //   if (foundPackage) {
    //     OfferPackageSearch(foundPackage)
    //   }
    // } else {
    //   message.info('Please select a package.')
    // }
  }

  return (
    <div className='w-full bg-white py-5 px-5 xl:px-7 rounded-b-xl shadow-lg'>
      <div className='w-full h-full flex flex-col lg:flex-row items-center justify-between gap-5'>
        <PackSelectInput
          options={allPackages || []}
          handleChange={handleChange}
        />

        <button
          type='button'
          className='w-full lg:w-auto bg-secondary h-14 md:h-16 flex items-center justify-center gap-2 rounded-lg px-5 2xl:px-7 cursor-pointer hover:opacity-90 transition-all'
          onClick={handleSearch}
          aria-label='Search'
        >
          <IoIosSearch size={28} className='text-white' />
          <p className='text-white font-medium lg:hidden'>Search</p>
        </button>
      </div>
    </div>
  )
}

export default SearchBox
