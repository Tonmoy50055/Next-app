import { Form, Select } from 'antd'
import { Controller } from 'react-hook-form'

export type TFormSelectProps = {
    label: string
    name: string
    required?: boolean
    options: { value: string | number | boolean; label: string; disabled?: boolean }[] | undefined
    disabled?: boolean
    mode?: 'multiple' | 'tags' | undefined
    placeholder?: string
    defaultValue?: any
}

const FormTagSelect = ({
    label,
    name,
    options,
    disabled,
    mode = 'tags',
    required,
    placeholder,
    defaultValue,
}: TFormSelectProps) => {
    return (
        <Controller
            name={name}
            defaultValue={defaultValue}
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
                    // required={required}
                    validateStatus={error ? 'error' : ''}
                    help={error?.message}
                >
                    <Select
                        {...field}
                        mode={mode}
                        size='large'
                        placeholder={placeholder}
                        options={options}
                        disabled={disabled}
                        allowClear
                        style={{ width: '100%' }}
                        value={mode ? (field.value ?? []) : field.value}
                        onChange={(val) => field.onChange(val)}
                    />
                </Form.Item>
            )}
        />
    )
}

export default FormTagSelect