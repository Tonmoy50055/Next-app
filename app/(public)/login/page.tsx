'use client'
import { verifyToken } from '@/data/verifyToken'
import { handleClickOnPageTop } from '@/lib/utils'
import { useLoginMutation } from '@/redux/api/features/auth/authApi'
import { useAuthStore } from '@/zustand/useAuthStore'
import { Button, Form, Input } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import { CiUser } from 'react-icons/ci'
import Swal from 'sweetalert2'
import PasswordInputClientField from './PasswordClientInput'

type LoginFormValues = {
  username: string
  password: string
}

const Login: React.FC = () => {
  const [login] = useLoginMutation()
  const [form] = Form.useForm<LoginFormValues>()
  const user = useAuthStore((state) => state.user)
  const navigate = useRouter()

  const onFinish = async (values: LoginFormValues) => {
    try {
      const res = await login(values).unwrap()
      console.log("RESS: ", res);
      
      if (res.success) {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: res.message ?? 'LOGIN SUCCESSFUL!',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          const user = verifyToken(res?.replyMessage?.token);

          if (user?.roles?.includes('ADMIN')) {
            return navigate.push('/dashboard/admin/add-package')
          } else {
            navigate.replace('/')
          }
        })
      }
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'LOGIN FAILED',
        text: error?.data?.message ?? 'INVALID USERNAME OR PASSWORD!',
      })
    }
  }

  return (
    <div className='md:min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-blue-50'>
      <div className='max-w-md w-full bg-white p-10 rounded-xl shadow-xl'>
        <div className='flex flex-col items-center mb-5'>
          <div className='space-y-2 text-center'>
            <h1 className='text-3xl xs:text-4xl font-semibold font-murecho tracking-wide text-gray-800'>
              Please Sign in
            </h1>
            <p className='text-xs xs:text-sm tracking-tight text-gray-600'>
              Sign in to unlock your travel adventure
            </p>
          </div>
        </div>
        <Form
          form={form}
          name='login'
          className='mt-10 ant-input-override'
          initialValues={{ remember: true }}
          onFinish={onFinish}
          validateTrigger='onSubmit'
        >
          <Form.Item
            name='username'
            validateStatus=''
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              prefix={<CiUser className='site-form-item-icon' />}
              placeholder='Username or Email'
              size='large'
              className='rounded-lg'
              variant='filled'
            />
          </Form.Item>
          <Form.Item
            name='password'
            validateStatus=''
            rules={[
              { required: true, message: 'Please input your Password!' },
              { min: 6, message: 'Password must be at least 6 characters!' },
            ]}
            validateTrigger={['onChange', 'onBlur']}
          >
            <PasswordInputClientField placeholder='Password' />
          </Form.Item>

          <div className='flex items-center justify-end'>
            <Link
              className='text-xs text-blue-600 hover:text-blue-800'
              href='/forgot-password'
            >
              Forgot password?
            </Link>
          </div>

          <Form.Item>
            <Button
              type='primary'
              htmlType='submit'
              className='mt-3 w-full bg-prime hover:bg-blue-600'
              size='large'
            >
              Sign in
            </Button>
          </Form.Item>

          <div className='text-center'>
            <span className='text-gray-600'>Don't have an account?</span>
            <Link
              href='/register'
              className='ml-1 text-blue-600 hover:text-blue-800'
              onClick={handleClickOnPageTop}
            >
              Sign up
            </Link>
          </div>
        </Form>
      </div>
    </div>
  )
}

export default Login
