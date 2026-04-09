'use client'
import { useGetAllAgentPackagesQuery } from '@/redux/api/features/package/packageApi'
import SearchBox from '.'
import { PackageType, TravelPackage } from '../dashboard/package/type'

export default function SearchBoxBody({
  btnCategory,
}: {
  btnCategory: PackageType
}) {
  const { data } = useGetAllAgentPackagesQuery('')

  const allPackages: TravelPackage[] = data?.replyMessage?.content

  const filteredData = allPackages?.filter(
    (pack: TravelPackage) => pack.packageType === btnCategory,
  )
  return <SearchBox allPackages={filteredData} />
}