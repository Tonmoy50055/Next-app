'use client'

import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
import { Input } from 'antd'
import { CiLock } from 'react-icons/ci'
import { useState } from 'react'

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
      prefix={<CiLock className='site-form-item-icon' />}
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
      className='rounded-lg'
    />
  )
}

export default PasswordInputClientField;
