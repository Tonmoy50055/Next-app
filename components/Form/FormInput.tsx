import { Form, Input, Spin } from 'antd'
import { ReactNode } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5'
import { MdOutlineErrorOutline } from 'react-icons/md'
import { CiCircleCheck } from 'react-icons/ci'
import { cn } from '@/lib/utils'

type TInputProps = {
  type: string
  name: string
  size?: 'small' | 'middle' | 'large'
  label?: string | ReactNode
  disabled?: boolean
  icon?: ReactNode
  placeholder?: string
  required?: boolean
  className?: string
  addonBefore?: ReactNode
  prefix?: ReactNode
  onBlur?: (value: string, setError: any, clearErrors: any) => void
  loading?: boolean
}

const FormInput = ({
  type,
  name,
  label,
  disabled,
  icon: defaultIcon,
  placeholder,
  required,
  size = 'large',
  className,
  addonBefore,
  prefix,
  onBlur,
  loading,
}: TInputProps) => {
  const { control, setError, clearErrors } = useFormContext()
  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState: { error } }) => (
          <Form.Item
            {...(label
              ? {
                label: required ? (
                  <span className='text-gray-500 font-medium'>
                    {label} <span className='text-red-500'>*</span>
                  </span>
                ) : (
                  <span className='text-gray-500 font-medium'>{label}</span>
                ),
              }
              : {})}
            required={false}
          >
            {type === 'password' ? (
              <>
                <Input.Password
                  {...field}
                  id={name}
                  className={`w-full ${cn(className)}`}
                  size={size}
                  disabled={disabled}
                  iconRender={(visible) =>
                    visible ? (
                      <IoEyeOutline style={{ color: 'green' }} />
                    ) : (
                      <IoEyeOffOutline
                        style={{
                          color: 'green',
                        }}
                      />
                    )
                  }
                  placeholder={placeholder}
                />
                {error && (
                  <small
                    className='absolute left-0 -bottom-5'
                    style={{ color: 'red' }}
                  >
                    {error.message}
                  </small>
                )}
              </>
            ) : (
              <>
                <Input
                  {...field}
                  type={type}
                  id={name}
                  className={`w-full ${cn(className)}`}
                  size={size}
                  disabled={disabled}
                  prefix={prefix}
                  suffix={
                    <div style={{ pointerEvents: 'auto' }}>
                      {loading ? (
                        <Spin size='small' />
                      ) : error ? (
                        <MdOutlineErrorOutline style={{ color: 'red' }} />
                      ) : field.value ? (
                        <CiCircleCheck className='text-green-500' />
                      ) : (
                        defaultIcon
                      )}
                    </div>
                  }
                  placeholder={placeholder}
                  addonBefore={addonBefore}
                  onBlur={async (e) => {
                    field.onBlur()
                    const value = e.target.value.trim()
                    if (!value) return
                    onBlur?.(value, setError, clearErrors)
                  }}
                />
                {error && (
                  <small
                    className='absolute left-0 -bottom-5'
                    style={{ color: 'red' }}
                  >
                    {error.message}
                  </small>
                )}
              </>
            )}
          </Form.Item>
        )}
      />
    </div>
  )
}

export default FormInput
