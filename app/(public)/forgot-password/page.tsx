"use client"
import { useForgotPasswordMutation } from '@/redux/api/features/auth/authApi'
import { Button, Form, Input } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CiMail } from 'react-icons/ci'
import Swal from 'sweetalert2'

type ForgotPasswordFormValues = {
  email: string
}

const ForgotPassword = () => {
  const [form] = Form.useForm<ForgotPasswordFormValues>()
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation()
  const navigate = useRouter()

  const onFinish = async (values: ForgotPasswordFormValues) => {
    try {
      const res = await forgotPassword(values).unwrap()
      if (res.success) {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title:
            res?.message ?? 'RESET PASSWORD LINK HAS BEEN SENT TO YOUR EMAIL!',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          navigate.replace('/login')
        })
      }
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Failed',
        text: error?.data?.message ?? 'SOMETHING WENT WRONG. PLEASE TRY AGAIN!',
      })
    }
  }

  return (
    <div className='md:min-h-[60vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full bg-white p-10 rounded-xl shadow-xl'>
        <div className='flex flex-col items-center mb-7'>
          <div className='space-y-2 text-center'>
           <div className='w-full flex items-center m-auto justify-center py-2 '>
                         <Link
                           href='/'>
                           <h1 className='font-cursive text-3xl text-primary'>Orizo</h1>
                         </Link>
                       </div>
            <h1 className='text-3xl font-semibold tracking-wide text-gray-800'>
              Forgot Password?
            </h1>
            <p className='text-xs text-gray-500'>
              We will send you a temporary password to reset your password
            </p>
          </div>
        </div>

        <Form
          form={form}
          name='forgotPassword'
          className='mt-10 ant-input-override'
          onFinish={onFinish}
          validateTrigger='onSubmit'
        >
          <Form.Item
            name='email'
            validateStatus=''
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input
              prefix={<CiMail className='site-form-item-icon' />}
              placeholder='Email'
              size='large'
              className='rounded-lg py-2! bg-white! px-2! border! border-gray-300! hover:border-blue-400!'
            />
          </Form.Item>

          <Form.Item>
            <Button
              type='primary'
              htmlType='submit'
              className='mt-3 w-full bg-primary! font-medium!'
              size='large'
              loading={isLoading}
              disabled={isLoading}
            >
              Send Reset Link
            </Button>
          </Form.Item>

          <div className='text-center'>
            <span className='text-gray-600'>Remember your password?</span>
            <Link
              href='/login'
              className='ml-1 text-blue-600 hover:text-blue-800'
            >
              Sign in
            </Link>
          </div>
        </Form>
      </div>
    </div>
  )
}

export default ForgotPassword
