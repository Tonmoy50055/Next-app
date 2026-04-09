import { OfferPackageTypes } from '@/types'
import { Select } from 'antd'
import Image from 'next/image'
import React, { ReactNode } from 'react'

interface SelectInputProps {
  options: OfferPackageTypes[]
  placeholder?: ReactNode
}

const SelectInput: React.FC<SelectInputProps> = ({ options, placeholder }) => {
  return (
    <div className='w-full'>
      <Select
        showSearch
        popupMatchSelectWidth={false}
        placeholder={placeholder}
        placement='bottomLeft'
        suffixIcon={null}
        filterOption={(input, option) =>
          (option?.label?.props?.children ?? '')
            .toLowerCase()
            .includes(input.toLowerCase())
        }
        options={options?.map((option) => ({
          label: (
            <div className='flex items-center space-x-3'>
              <Image
                src={option.image}
                width={40}
                height={40}
                className='size-10 rounded-full'
                alt={option.title}
              />
              <p className='text-secondary font-murecho font-semibold'>
                {option.title}
              </p>
            </div>
          ),
          value: option.title,
        }))}
        className='w-full caret-transparent h-[70px] 2xl:h-20'
      />
    </div>
  )
}

export default SelectInput
