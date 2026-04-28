'use client'

import { verifyToken } from '@/data/verifyToken'
import { handleClickOnPageTop } from '@/lib/utils'
import { useLoginMutation } from '@/redux/api/features/auth/authApi'
import { Button, Form, Input } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import Swal from 'sweetalert2'
import PasswordInputClientField from './PasswordClientInput'
import { FaRegUser } from "react-icons/fa6"
import { useAuthStore } from '@/zustand/useAuthStore'
import { ROLE_REDIRECT } from '@/constants/routes'

type LoginFormValues = {
  username: string
  password: string
}

const Login: React.FC = () => {
  const [login, { isLoading }] = useLoginMutation()
  const [form] = Form.useForm<LoginFormValues>()
  const navigate = useRouter()
  const { logout } = useAuthStore()

  useEffect(() => {
    const token = document.cookie.includes('token')
    if (!token) {
      logout()
    }
  }, [])

  const onFinish = async (values: LoginFormValues) => {
    try {
      const res = await login(values).unwrap()

      if (res.success) {
        const user = verifyToken(res?.replyMessage?.token)

        useAuthStore
          .getState()
          .setUser({ user, token: res?.replyMessage?.token })

        const userRoles: string[] = user.roles || []

        const redirectPath =
          userRoles?.map((r) => ROLE_REDIRECT[r]).find(Boolean) || '/'

        Swal.fire({
          position: 'center',
          icon: 'success',
          title: res.message ?? 'LOGIN SUCCESSFUL!',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          const isProd = location.protocol === 'https:'

          document.cookie = `token=${res.replyMessage.token}; path=/; max-age=86400; samesite=strict${isProd ? '; secure' : ''
            }`
          navigate.replace(redirectPath)
        })
      }
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'LOGIN FAILED',
        text: error?.data?.message ?? 'INVALID EMAIL OR PASSWORD!',
      })
    }
  }

  return (
    <div className='md:min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full bg-white p-10 rounded-xl shadow-xl'>
        <div className='flex flex-col items-center mb-5'>
          <div className='space-y-2 text-center'>
            <div className='w-full flex items-center justify-between py-2 horizantalPadding'>
              <Link
                href='/'
              >
                <h1 className='font-cursive text-3xl text-primary'>Orizo</h1>
              </Link>
            </div>
            <h1 className='text-3xl xs:text-3xl font-semibold text-gray-800'>
              Please Sign in
            </h1>
            <p className='text-xs sm:text-sm tracking-wide text-gray-500'>
              Sign in to continue shopping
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
            name='email'
            validateStatus=''
            rules={[{ required: true, message: 'Please input your email!' }]}
          >
            <Input
              prefix={<FaRegUser className='text-gray-400' />}
              placeholder='Enter your email'
              size='large'
              className='rounded-lg py-2! bg-white! px-2! border! border-gray-300! hover:border-blue-400!'
              variant='filled'
              type='email'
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
            <PasswordInputClientField placeholder='Enter your password' />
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
              className='mt-3 w-full bg-primary!'
              size='large'
              loading={isLoading}
            >
              Sign in
            </Button>
          </Form.Item>

          <div className='text-center'>
            <span className='text-gray-500'>Don't have an account?</span>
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
