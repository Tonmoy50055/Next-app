'use client'

import DataError from '@/data/DataError'
import DataLoading from '@/data/DataLoading'
import { useGetAllAgentPackagesQuery } from '@/redux/api/features/package/packageApi'
import EditPackageCard from './EditPackageCard'
import { TravelPackage } from './type'
import NotFound from '@/app/(public)/not-found'

export default function EditPackage() {
  const {
    data: allPackages,
    isLoading,
    isError,
  } = useGetAllAgentPackagesQuery('')

  if (isLoading) {
    return <DataLoading />
  }

  if (isError || !allPackages?.replyMessage.content) {
    return (
      <DataError
        message={{
          status: 404,
          details: 'Failed to load packages. Please try again later.',
        }}
      />
    )
  }

  if (!allPackages?.replyMessage.content) {
    return <NotFound />
  }

  return (
    <div className='container mx-auto flex flex-wrap gap-8'>
      {allPackages?.replyMessage.content?.map((packageData: TravelPackage) => (
        <EditPackageCard key={packageData.id} data={packageData} />
      ))}
    </div>
  )
}
