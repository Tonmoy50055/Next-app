'use client'
import DataError from '@/data/DataError'
import DataLoading from '@/data/DataLoading'
import { useUserInfoShowQuery } from '@/redux/api/features/myProfile/myProfileApi'
import { useState } from 'react'
import ProfileEdit from './Edit'
import ProfileShow from './Show'

export type UserProfileData = {
  basicInfo?: {
    firstName: string
    lastName: string
    birthday: string
  }
  contactInfo?: {
    email: string
    contactNumber: string
    address: string
    city: string
    country: string
  }
  passportInfo?: {
    passportNumber: string
    passportExpiryDate: string
    passportIssueDate: string
  }
  username?: string
  _id: string
}

export type ProfilerPropsType = {
  myProfileMode: () => void
  UserProfileData: UserProfileData
}

export default function MyProfile() {
  const { data, isLoading, isError } = useUserInfoShowQuery('')
  const [isEditMode, setEditMode] = useState(false)

  if (isLoading) return <DataLoading fullScreen={false} />

  if (isError || !data?.data)
    return <DataError message={{ status: 404, details: 'Data not found' }} />

  const ProfileComponent = isEditMode ? ProfileEdit : ProfileShow

  return (
    <ProfileComponent
      myProfileMode={() => setEditMode(!isEditMode)}
      UserProfileData={data?.data}
    />
  )
}
