import { DatePicker, Form } from 'antd';
import { cn } from '../../lib/utils';

import { useFormContext, Controller } from 'react-hook-form';
import dayjs from 'dayjs';
import { getErrorMessageByPropertyName } from '@/lib/schemaValidator';

type TDatePickerProps = {
  name: string;
  label?: string;
  placeholder?: string;
  className?: string;
  labelClassName?: string;
  suffixIcon?: React.ReactNode;
  format?: string;
  size?: 'small' | 'middle' | 'large';
};

const FormDatePicker = ({
  name,
  label,
  placeholder,
  className,
  labelClassName,
  suffixIcon,
  format = 'YYYY-MM-DD',
  size = 'large',
}: TDatePickerProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const errorMessage = getErrorMessageByPropertyName(errors, name);

  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange, ...field } }) => (
          <Form.Item
            label={<p className={cn('text-gray-600 block', labelClassName)}>{label}</p>}
            validateStatus={errorMessage ? 'error' : ''}
            help={
              <p className="text-[10px] ml-1 font-popins">{errorMessage}</p>
            }
          >
            <DatePicker
              {...field}
              size={size}
              style={{ width: '100%' }}
              placeholder={placeholder}
              className={cn(className, 'w-full')}
              format={format}
              onChange={(date) => {
                onChange(date ? date.format(format) : null);
              }}
              value={value ? dayjs(value) : null}
              suffixIcon={suffixIcon}
              variant="outlined"
            />
          </Form.Item>
        )}
      />
    </>
  );
};

export default FormDatePicker;
