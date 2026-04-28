'use client'

import { handleClickOnPageTop } from '@/lib/utils'
import { useRegisterMutation } from '@/redux/api/features/auth/authApi'
import { Button, Form, Input } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { CiLock, CiMail, CiPhone, CiUser } from 'react-icons/ci'
import Swal from 'sweetalert2'

type SignupFormValues = {
  username: string
  email: string
  mobile: string
  password: string
}

const Register: React.FC = () => {
  const [form] = Form.useForm()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [register, {isLoading}] = useRegisterMutation()
  const Navigate = useRouter()

  const onFinish = async (values: SignupFormValues) => {
    try {
      const res = await register(values).unwrap()
      if (res.success) {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: res.message ?? 'REGISTRATION COMPLETED SUCCESSFULLY!',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          Navigate.push('/login')
        })
      }
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'REGISTRATION FAILED',
        text: error?.data?.message ?? 'SOMETHING WENT WRONG!',
      })
    }
  }

  return (
    <div className='md:min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full bg-white p-10 rounded-xl shadow-xl'>
        <div className='flex flex-col items-center mb-7'>
          <div className='space-y-2 text-center'>
              <div className='w-full flex items-center justify-center py-2 '>
                         <Link
                           href='/'
                           >
                           <h1 className='font-cursive text-3xl text-primary'>Orizo</h1>
                         </Link>
                       </div>
            <h1 className='text-3xl font-semibold tracking-wide text-gray-800'>
              Create an Account
            </h1>
            <p className='text-xs xs:text-sm  text-gray-500'>
              Continue your shopping journey
            </p>
          </div>
        </div>

        {/* <p className='my-7 flex items-center justify-center space-x-1 py-2 bg-gray-100 rounded-lg cursor-pointer'>
          <FcGoogle className='w-[25px] h-[25px]' />
          <span className='text-xl font-semibold tracking-wide'>Google</span>
        </p>

        <Divider
          orientation='center'
          plain
          style={{ borderColor: whiteGray, color: whiteGray }}
        >
          Or Sign up with
        </Divider> */}

        <Form
          form={form}
          name='signup'
          onFinish={onFinish}
          layout='vertical'
          scrollToFirstError
          className='mt-10 ant-input-override'
        >
          <Form.Item
            name='username'
            validateStatus=''
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              prefix={<CiUser />}
              placeholder='Username'
              variant='filled'
              size='large'
              className='rounded-lg py-2! bg-white! px-2! border! border-gray-300! hover:border-blue-400!'
            />
          </Form.Item>

          <Form.Item
            name='email'
            validateStatus='success'
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email address!' },
            ]}
          >
            <Input
              prefix={<CiMail />}
              placeholder='Email'
              variant='filled'
              size='large'
              className='rounded-lg py-2! bg-white! px-2! border! border-gray-300! hover:border-blue-400!'
            />
          </Form.Item>
          <Form.Item
            name='contactNumber'
            validateStatus=''
            rules={[
              { required: true, message: 'Please input your contact number!' },
              {
                pattern: /^[0-9]{11}$/,
                message: 'Please enter a valid number (Ex: +880-01XXXXXXXXX)',
              },
            ]}
            
          >
            <Input
              addonBefore={
                <div className='flex items-center gap-1'>
                  <CiPhone className='text-gray-400' />
                  <span className='text-gray-500 select-none'>+880</span>
                </div>
              }
              placeholder='01XXXXXXXXXX'
              maxLength={11}
              size='large'
              className='rounded-lg bg-white! hover:border-blue-400!'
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
            <Input.Password
              prefix={<CiLock />}
              placeholder='Password'
              visibilityToggle={{
                visible: passwordVisible,
                onVisibleChange: setPasswordVisible,
              }}
              variant='filled'
              size='large'
              className='rounded-lg py-2! bg-white! px-2! border! border-gray-300! hover:border-blue-400!'
            />
          </Form.Item>

          <Form.Item>
            <Button
              type='primary'
              htmlType='submit'
              className='mt-3 w-full bg-primary!'
              size='large'
              loading={isLoading}
            >
              Sign up
            </Button>
          </Form.Item>

          <div className='text-center'>
            <span className='text-gray-600'>Already have an account?</span>
            <Link
              href='/login'
              className='ml-1 text-blue-600 hover:text-blue-800'
              onClick={handleClickOnPageTop}
            >
              Sign in
            </Link>
          </div>
        </Form>
      </div>
    </div>
  )
}

export default Register
