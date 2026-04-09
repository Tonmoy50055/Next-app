'use client'
import { Form } from '@/components/Form'
import FormInput from '@/components/Form/FormInput' // Assuming you have this
import FormSelect from '@/components/Form/FormSelect'
import {
  useAddPlaceByCountryIdMutation,
  useGetAllCountriesQuery,
} from '@/redux/api/features/package/packageApi'
import { Button, message } from 'antd'
import { useState } from 'react'

export default function AddPlace() {
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(
    null,
  )
  const { data: countriesData } = useGetAllCountriesQuery('')
  const [addPlaceByCountryId, { isLoading }] = useAddPlaceByCountryIdMutation()

  const onSubmit = async (data: any) => {
    if (!selectedCountryId) {
      message.error('Please select a country first')
      return
    }
    if (!data.placeName) {
      message.error('Please enter a place name')
      return
    }

    try {
      await addPlaceByCountryId({
        countryId: selectedCountryId,
        placeName: data.placeName,
      }).unwrap()
      message.success('Place added successfully!')
    } catch (err) {
      message.error('Failed to add place')
    }
  }
  
  // Map countries for the dropdown
  const countryOptions =
    countriesData?.replyMessage?.map((country: any) => ({
      value: country.id,
      label: country.countryName,
    })) || []

  return (
    <div className='mt-5 mx-auto p-6 bg-gray-50 shadow-md rounded-lg'>
      <h2 className='text-xl font-bold mb-6'>Add Place to Country</h2>

      <Form onSubmit={onSubmit}>
        <FormSelect
          name='countryId'
          label='Select Country'
          options={countryOptions}
          placeholder='Choose a country'
          onChange={(value: any) => setSelectedCountryId(value)}
          required
        />

        {/* 2. Input for the New Place Name */}
        <div className='mt-4'>
          <FormInput
            type='text'
            name='placeName'
            label='Place Name'
            placeholder='Enter city or place name'
            required
          />
        </div>

        <Button
          type='primary'
          htmlType='submit'
          className='mt-6 w-full'
          loading={isLoading}
          disabled={!selectedCountryId}
        >
          Add Place
        </Button>
      </Form>

      {/* 3. Visual Hint */}
      {!selectedCountryId && (
        <p className='text-xs text-amber-600 mt-2'>
          * You must select a country before adding a place.
        </p>
      )}
    </div>
  )
}
