"use client"
import { useChangePasswordMutation } from '@/redux/api/features/auth/authApi'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { Button, Form, Input } from 'antd'
import Swal from 'sweetalert2'


export default function ChangePassword() {
  const [form] = Form.useForm()
  const [changePassword, { isLoading }] = useChangePasswordMutation()

  const onFinish = async (values: {
    newPassword: string
    confirmPassword: string
  }) => {
    try {
      const res = await changePassword({
        newPassword: values.newPassword,
      }).unwrap()
      if (res.success) {
        Swal.fire({
          position: 'center',
          title: res?.message ?? 'PASSWORD CHANGED SUCCESSFULLY!',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        })
      }
      form.resetFields()
    } catch (error: FetchBaseQueryError | any) {
      Swal.fire({
        title: 'ERROR',
        text: error?.data?.message ?? 'FAILED TO CHANGE PASSWORD!',
        icon: 'error',
      })
    }
  }

  return (
    <main className='bg-white py-2'>
      <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-2'>
        Change Password
      </h3>

      <Form
        form={form}
        layout='vertical'
        onFinish={onFinish}
        requiredMark={false}
        className='ant-input-override'
      >
        <Form.Item
          name='newPassword'
          label={
            <div className='flex items-center gap-1'>
              New Password <span className='text-red-500'>*</span>
            </div>
          }
          required
          rules={[
            { required: true, message: 'Please input your new password!' },
            { min: 6, message: 'Password must be at least 6 characters!' },
          ]}
        >
          <Input.Password className='w-full' placeholder='Enter new password' />
        </Form.Item>

        <Form.Item
          label={
            <div className='flex items-center gap-1'>
              Confirm New Password <span className='text-red-500'>*</span>
            </div>
          }
          name='confirmPassword'
          required
          dependencies={['newPassword']}
          rules={[
            { required: true, message: 'Please confirm your new password!' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve()
                }
                return Promise.reject(
                  new Error('The two passwords do not match!')
                )
              },
            }),
          ]}
        >
          <Input.Password
            className='w-full'
            placeholder='Confirm new password'
          />
        </Form.Item>

        <Form.Item className='mb-0'>
          <Button
            htmlType='submit'
            loading={isLoading}
            className='mt-5 w-full bg-blue-500 transition-colors duration-500 hover:bg-blue-600 text-white font-medium py-2'
            size='large'
          >
            Change Password
          </Button>
        </Form.Item>
      </Form>
    </main>
  )
}
