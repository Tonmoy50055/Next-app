import { Form as AntForm } from 'antd'
import { ReactNode } from 'react'
import {
  DefaultValues,
  FieldValues,
  FormProvider,
  Resolver,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from 'react-hook-form'

type TFormConfig<T extends FieldValues> = {
  defaultValues?: DefaultValues<T>
  resolver?: Resolver<T>
  mode?: 'onBlur' | 'onChange' | 'onSubmit' | 'onTouched' | 'all'
  id?: string
}

type TFormProps<T extends FieldValues> = {
  onSubmit: SubmitHandler<T>
  children: ReactNode
} & TFormConfig<T>

const Form = <T extends FieldValues>({
  onSubmit,
  children,
  defaultValues,
  resolver,
  mode = 'onSubmit',
  id,
}: TFormProps<T>) => {
  const methods: UseFormReturn<T> = useForm<T>({
    defaultValues,
    resolver,
    mode,
  })

  const submit: SubmitHandler<T> = async (data) => {
    try {
      await onSubmit(data)
      methods.reset()
    } catch (error) {
      console.error('Form submission failed:', error)
    }
  }

  return (
    <FormProvider {...methods}>
      <AntForm layout='vertical' id={id} onFinish={methods.handleSubmit(submit)}>
        {children}
      </AntForm>
    </FormProvider>
  )
}

export default Form
