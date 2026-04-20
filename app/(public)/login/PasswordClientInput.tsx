'use client'

import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
import { Input } from 'antd'
import { useState } from 'react'
import { FiLock } from "react-icons/fi"


type PasswordInputProps = {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  size?: 'small' | 'middle' | 'large'
}

const PasswordInputClientField: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  placeholder = 'Password',
  size = 'large',
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false)

  return (
    <Input.Password
      prefix={<FiLock className='text-gray-400' />}
      placeholder={placeholder}
      size={size}
      value={value}
      onChange={onChange}
      iconRender={(visible) =>
        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
      }
      visibilityToggle={{
        visible: passwordVisible,
        onVisibleChange: setPasswordVisible,
      }}
      className='rounded-lg py-2! bg-white! px-2!'
    />
  )
}

export default PasswordInputClientField;
