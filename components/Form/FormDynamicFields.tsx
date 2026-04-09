import { Form, Input, Button } from 'antd';
import { Controller, useFieldArray, Control } from 'react-hook-form';
import { FaPlus, FaTrash } from 'react-icons/fa';

type TFormDynamicFieldsProps = {
    control: Control<any>;
    name: string;
    label?: string;
    firstFieldName: string;
    secondFieldName: string;
    firstFieldPlaceholder?: string;
    secondFieldPlaceholder?: string;
    addButtonText?: string;
    required?: boolean;
};

const FormDynamicFields = ({
    control,
    name,
    label,
    firstFieldName,
    secondFieldName,
    firstFieldPlaceholder,
    secondFieldPlaceholder,
    addButtonText = 'Add More',
    required
}: TFormDynamicFieldsProps) => {

    const { fields, append, remove } = useFieldArray({
        control,
        name,
    });

    return (
        <div className='col-span-2'>
            {label &&
                <p className='text-gray-600 font-medium mb-3'>
                    {label}{" "}
                    {required && <span className='text-red-500'>*</span>}
                </p>
            }

            {fields?.map((field, index) => (
                <div key={field.id} className='flex items-start gap-2'>
                    <div className='w-11'>
                        <Controller
                            name={`${name}.${index}.${firstFieldName}`}
                            control={control}
                            render={({ field: inputField }) => (
                                <Input
                                    {...inputField}
                                    placeholder={firstFieldPlaceholder}
                                    value={index + 1}
                                    size='large'
                                    className='text-center font-bold text-secondary!'
                                    readOnly
                                />
                            )}
                        />
                    </div>

                    <div className='flex-1'>
                        <Controller
                            name={`${name}.${index}.${secondFieldName}`}
                            control={control}
                            render={({ field: inputField, fieldState: { error } }) => (
                                <Form.Item
                                    validateStatus={error ? 'error' : ''}
                                    help={error?.message}
                                    className='mb-0'
                                >
                                    <Input
                                        {...inputField}
                                        placeholder={secondFieldPlaceholder}
                                        size='large'
                                    />
                                </Form.Item>
                            )}
                        />
                    </div>

                    {fields.length > 1 && (
                        <div className='py-0.5 border border-gray-300 rounded' >
                            <Button
                                danger
                                type='text'
                                icon={<FaTrash />}
                                onClick={() => remove(index)}
                            />
                        </div>
                    )}
                </div>
            ))
            }

            <div className='flex justify-end'>
                <Button
                    type='primary'
                    icon={<FaPlus />}
                    className='bg-secondary!'
                    onClick={() =>
                        append({
                            [firstFieldName]: fields.length + 1,
                            [secondFieldName]: '',
                        })
                    }
                >
                    {addButtonText}
                </Button>
            </div>
        </div >
    );
};

export default FormDynamicFields;