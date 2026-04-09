"use client"
import { Avatar, Button, Col, Row } from 'antd'
import moment from 'moment'
import { SubmitHandler } from 'react-hook-form'
import { HiArrowLeft } from 'react-icons/hi2'
import { Form, FormDatePicker, FormInput } from '../../../../../components/Form'

import { ProfilerPropsType } from '../Index'
import Swal from 'sweetalert2'
import { FaUserLarge } from 'react-icons/fa6'
import { handleClickOnPageTop } from '@/data/HandleOnTop'
import { profileEditResolver, ProfileEditSchemas } from '@/schema/profile.edit.schemas'
import { useUserInfoEditMutation } from '@/redux/api/features/myProfile/myProfileApi'

export default function ProfileEdit({
  myProfileMode,
  UserProfileData,
}: ProfilerPropsType) {
  const { basicInfo, contactInfo, passportInfo, username, _id } =
    UserProfileData

  const userProfildDefaultValues = {
    first_name: basicInfo?.firstName,
    last_name: basicInfo?.lastName,
    birth_of_date: basicInfo?.birthday
      ? moment(basicInfo.birthday).format('YYYY-MM-DD')
      : null,
    phone: contactInfo?.contactNumber,
    address: contactInfo?.address,
    city: contactInfo?.city,
    country: contactInfo?.country,
    email: contactInfo?.email,
    passport_number: passportInfo?.passportNumber,
    passport_expiry_date: passportInfo?.passportExpiryDate
      ? moment(passportInfo.passportExpiryDate).format('YYYY-MM-DD')
      : null,
    passport_issue_date: passportInfo?.passportIssueDate
      ? moment(passportInfo.passportIssueDate).format('YYYY-MM-DD')
      : null,
  }

  const [userInfoEdit] = useUserInfoEditMutation()
  const onSubmit: SubmitHandler<ProfileEditSchemas> = async (data) => {
    const UserProfileData = {
      basicInfo: {
        firstName: data.first_name,
        lastName: data.last_name,
        birthday: data.birth_of_date,
      },
      contactInfo: {
        email: contactInfo?.email,
        contactNumber: data.phone,
        address: data.address,
        city: data.city,
        country: data.country,
      },
      passportInfo: {
        passportNumber: data.passport_number ?? '',
        passportExpiryDate: data.passport_expiry_date ?? '',
        passportIssueDate: data.passport_issue_date ?? '',
      },
    }

    try {
      const res = await userInfoEdit({
        data: UserProfileData,
        id: _id,
      }).unwrap()
      if (res.success) {
        myProfileMode()
        handleClickOnPageTop()
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: res.message ?? 'User Information Updated Successfully!',
          showConfirmButton: false,
          timer: 1500,
        })
      }
    } catch (error: any) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: error?.data?.message ?? 'Update Error!',
        showConfirmButton: false,
        timer: 1500,
      })
    }
  }
  return (
    <main className='bg-white py-5'>
      <Row className='flex items-center justify-between mb-8 gap-5 lg:gap-0 flex-wrap'>
        <Col flex='auto' className='flex items-center space-x-4'>
          <Avatar size={60} icon={<FaUserLarge />} className='bg-secondary!' />
          <div className='ml-3'>
            <h2 className='text-xl 2xl:text-2xl font-bold'>{username}</h2>
            <p className='text-sm text-gray-600'>{contactInfo?.email}</p>
          </div>
        </Col>
        <Col>
          <Button
            type='primary'
            onClick={() => myProfileMode()}
            className='px-3 py-2 text-sm flex items-center bg-blue-500 hover:bg-blue-600 text-white'
          >
            <HiArrowLeft />
            Back to Profile
          </Button>
        </Col>
      </Row>

      {/* Personal Details Section */}
      <section>
        <Form
          onSubmit={onSubmit}
          resolver={profileEditResolver}
          defaultValues={userProfildDefaultValues}
        >
          <Row gutter={[30, 10]}>
            <Col span={24}>
              <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-1'>
                Personal Details
              </h3>
            </Col>

            <Col span={12}>
              <FormInput
                name='first_name'
                placeholder='First name'
                size='large'
                type='text'
                label='First Name'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>
            <Col span={12}>
              <FormInput
                name='last_name'
                placeholder='Last name'
                size='large'
                type='text'
                label='Last Name'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>

            <Col span={12}>
              <label className='pl-2 text-gray-700'>Date of Birth</label>
              <FormDatePicker name='birth_of_date' className='mt-1 w-full' />
            </Col>
          </Row>

          {/* Contact Details */}
          <Row gutter={[30, 10]} className='mt-7'>
            <Col span={24}>
              <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-1'>
                Contact Details
              </h3>
            </Col>

            <Col span={12}>
              <FormInput
                name='phone'
                placeholder='+8801898777394'
                size='large'
                type='tel'
                label='Contact Number'
                className='w-full mt-1 placeholder:text-gray-400'
                disabled={true}
              />
            </Col>
            <Col span={12}>
              <FormInput
                name='address'
                placeholder='Address'
                size='large'
                type='text'
                label='Address'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>

            <Col span={12}>
              <FormInput
                name='city'
                placeholder='City'
                size='large'
                type='text'
                label='City'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>
            <Col span={12}>
              <FormInput
                name='country'
                placeholder='Country'
                size='large'
                type='text'
                label='Country'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>
          </Row>

          {/* Passport Information */}
          <Row gutter={[30, 10]} className='mt-7'>
            <Col span={24} className='mb-5'>
              <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-1'>
                Passport Information
              </h3>
              <p className='text-xs text-gray-500'>
                If you have a passport, fill in this section to save time during
                flight bookings.
              </p>
            </Col>

            <Col span={12}>
              <FormInput
                name='passport_number'
                placeholder='Passport Number'
                size='large'
                type='text'
                label='Passport Number'
                className='w-full mt-1 placeholder:text-gray-400'
              />
            </Col>
            <Col span={12}>
              <label className='pl-2 text-gray-700'>Passport Expiry Date</label>
              <FormDatePicker
                name='passport_expiry_date'
                className='w-full mt-1'
              />
            </Col>
            <Col span={12}>
              <label className='pl-2 text-gray-700'>Passport Issue Date</label>
              <FormDatePicker
                name='passport_issue_date'
                className='w-full mt-1'
              />
            </Col>
          </Row>

          <Button
            className='mt-5 w-full bg-blue-500! transition-colors duration-500 hover:bg-blue-600! text-white! font-medium py-2'
            htmlType='submit'
            size='large'
          >
            Save Changes
          </Button>
        </Form>
      </section>
    </main>
  )
}
