import { Form, Select } from 'antd'
import { Controller } from 'react-hook-form'

export type TFormSelectProps = {
  label?: string
  name: string
  required?: boolean
  options:
  | { value: string | number | boolean; label: string; disabled?: boolean }[]
  | undefined
  disabled?: boolean
  mode?: 'multiple' | undefined
  showSearch?: boolean
  filterOption?: (
    input: string,
    option?: { label: string; value: any },
  ) => boolean
  placeholder?: string
  className?: string
  optionLabelProp?: string
  defaultValue?: any
  onChange?: (value: any) => void
}

const FormSelect = ({
  label,
  name,
  options,
  disabled,
  mode,
  required,
  showSearch,
  filterOption,
  placeholder,
  className,
  optionLabelProp = 'label',
  defaultValue,
  onChange,
}: TFormSelectProps) => {
  return (
    <div>
      <Controller
        name={name}
        render={({ field, fieldState: { error } }) => (
          <Form.Item
            label={
              required ? (
                <span className='text-gray-600 font-medium'>
                  {label} <span className='text-red-500'>*</span>
                </span>
              ) : (
                <span className='text-gray-600 font-medium'>{label}</span>
              )
            }
          >
            <Select
              {...field}
              value={
                mode === 'multiple'
                  ? (field.value ?? [])
                  : field.value !== undefined
                    ? field.value
                    : undefined
              }
              size='large'
              style={{ width: '100%' }}
              dropdownStyle={{ borderRadius: 8, padding: 8 }}
              options={options}
              disabled={disabled}
              mode={mode}
              showSearch={showSearch}
              filterOption={filterOption}
              placeholder={placeholder}
              optionLabelProp={optionLabelProp}
              className={className}
              defaultValue={defaultValue}
              onChange={(value) => {
                field.onChange(value)
                onChange?.(value)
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
          </Form.Item>
        )}
      />
    </div>
  )
}

export default FormSelect
