'use client'

import { useAddCountryMutation } from '@/redux/api/features/package/packageApi'
import { Button, Input, message } from 'antd'
import { useState } from 'react'

export default function AddCountry() {
  const [countryName, setCountryName] = useState('')

  const [addCountry, { isLoading }] = useAddCountryMutation()

  const onSubmit = async () => {
    if (!countryName.trim()) {
      return message.warning('Please enter a country name')
    }

    try {
      await addCountry({ countryName }).unwrap()
      message.success('Country added successfully!')
      setCountryName('')
    } catch (error) {
      message.error('Failed to add country')
      console.error(error)
    }
  }

  return (
    <div className="w-full max-w-md relative">
      <div className="absolute -inset-1 bg-linear-to-r from-[#00026E]/20 to-indigo-400/20 blur-xl opacity-50 rounded-md"></div>
      <div className="relative bg-white/90 backdrop-blur-xl rounded-md shadow-xl border border-white/40 p-7">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Add Country 🌍
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Quickly add a new destination to your system
          </p>
        </div>

        <div className="mb-5">
          <p className="text-sm font-medium! text-gray-700 block mb-2">
            Country Name
          </p>

          <Input
            size="large"
            placeholder="e.g. Bangladesh"
            value={countryName}
            onChange={(e) => setCountryName(e.target.value)}
            disabled={isLoading}
            onPressEnter={onSubmit}
            className="!rounded-xl px-3 py-2 
                focus:!border-[#00026E] 
                hover:!border-[#00026E]/60
                transition-all duration-200"
          />
        </div>

        {/* Button */}
        <Button
          type="primary"
          size="large"
          onClick={onSubmit}
          loading={isLoading}
          block
          disabled={!countryName.trim()}
          className="!bg-[#00026E] 
              hover:!bg-[#00026E]/90 
              active:!scale-[0.98]
              !border-none 
              rounded-xl!
              h-12 
              text-white!
              font-medium! 
              shadow-md 
              transition-all duration-200"
        >
          Add Country
        </Button>

        <p className="text-xs text-gray-400 text-center mt-4">
          Make sure the country name is unique
        </p>
      </div>
    </div>
  )
}
