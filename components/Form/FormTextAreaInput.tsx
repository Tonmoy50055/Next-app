import { Input, Form } from 'antd'
import { ReactNode } from 'react'
import { getErrorMessageByPropertyName } from '../../lib/schemaValidator'
import { useFormContext, Controller } from 'react-hook-form'
import { cn } from '../../lib/utils'

const { TextArea } = Input

type TextAreaProps = {
  className?: string
  labelClassName?: string
  size?: 'small' | 'middle' | 'large'
  placeholder: string
  prefix?: ReactNode
  variant?: 'filled' | 'outlined' | 'borderless'
  name: string
  value?: string | undefined
  id?: string
  label?: string
  required?: boolean
  rows?: number
}

const FormTextAreaInput = ({
  className,
  labelClassName,
  size = 'large',
  placeholder,
  variant = 'outlined',
  value,
  id,
  label,
  required,
  name,
  rows = 4, // Default number of rows
}: TextAreaProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext()

  const errorMessage = getErrorMessageByPropertyName(errors, name)

  return (
    <Form.Item
      label={<p className={cn('text-gray-600 block', labelClassName)}>{label}</p>}
      validateStatus={errorMessage ? 'error' : ''}
      help={<p className='text-[10px] ml-1 font-frank'>{errorMessage}</p>}
    >
      {required && <span style={{ color: 'red', fontSize: '10px' }}>*</span>}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <TextArea
            {...field}
            className={cn(className, 'w-full text-black')}
            size={size}
            placeholder={placeholder}
            value={value ?? field.value}
            id={id}
            rows={rows}
            variant={variant}
          />
        )}
      />
    </Form.Item>
  )
}

export default FormTextAreaInput
