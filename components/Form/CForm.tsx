import { Form as AntForm } from 'antd'
import { ReactNode } from 'react'
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form'

type TFormProps<T extends FieldValues> = {
  methods: UseFormReturn<T>
  onSubmit: SubmitHandler<T>
  children: ReactNode
  id?: string
}

const CForm = <T extends FieldValues>({
  methods,
  onSubmit,
  children,
  id,
}: TFormProps<T>) => {

  const submit: SubmitHandler<T> = async (data) => {
    try {
      await onSubmit(data)
      // methods.reset()
    } catch (error) {
      console.error('Form submission failed:', error)
    }
  }

  return (
    <FormProvider {...methods}>
      <AntForm layout="vertical" id={id} onFinish={methods.handleSubmit(submit)}>
        {children}
      </AntForm>
    </FormProvider>
  )
}

export default CForm