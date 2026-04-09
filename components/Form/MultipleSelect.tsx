"use client"
import React from 'react'
import { Form, Select } from 'antd'
import type { SelectProps } from 'antd'
import { Controller } from 'react-hook-form'

interface DynamicSelectProps {
  options: SelectProps['options']
  defaultValues?: string[]
  placeholder?: string
  allowClear?: boolean
  disabled?: boolean
  required?: boolean
  label: string
  className?: string
  name: string

}

const DynamicMultipleSelect: React.FC<DynamicSelectProps> = ({
  options,
  defaultValues = [],
  placeholder = 'Please select',
  allowClear = true,
  disabled = false,
  required = false,
  label,
  className,
  name,
}) => {
  return (
    <div className='w-full'>
      <Controller
        name={name}
        render={({ field, fieldState: { error } }) => (
          <Form.Item
            label={
              required ? (
                <span>
                  {label} <span className='text-red-500'>*</span>
                </span>
              ) : (
                label
              )
            }
          >
            <Select
              {...field}
              allowClear={allowClear}
              style={{ width: '100%' }}
              placeholder={placeholder}
              defaultValue={defaultValues}
              onChange={(val) => field.onChange(val)}
              options={options}
              disabled={disabled}
              size='large'
              className={`${className}`}
              mode="tags"
            />
            {error && (
              <small
                className='absolute left-0 whitespace-nowrap text-[10px] sm:text-xs -bottom-5'
                style={{ color: 'red' }}
              >
                {error.message}
              </small>
            )}
          </Form.Item>
        )}
      />
    </div>
  )
}

export default DynamicMultipleSelect
