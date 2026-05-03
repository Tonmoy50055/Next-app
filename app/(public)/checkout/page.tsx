'use client'

import { useState } from 'react'
import { BsTrash3, BsPlus, BsDash } from "react-icons/bs"
import { Divider, Form, Input, message, Spin } from "antd"
import { useCartStore } from '@/zustand/useCartStore'
import { useAddOrderMutation } from '@/redux/api/features/product/productApi'
import { LoadingOutlined } from '@ant-design/icons'
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation'

type TCartInput = {
  full_name: string
  address: string
  phone: string
}

const CheckoutPage = () => {
  const [form] = Form.useForm<TCartInput>()
  const navigate = useRouter()
  const [addOrder, { isLoading }] = useAddOrderMutation()
  const { cartItems, addItem, Decrement, removeItem, getCartTotal, clearCart } = useCartStore()
  const total = getCartTotal()

  const [deliveryType, setDeliveryType] = useState<'inside' | 'outside'>('inside')
  const deliveryCharge = deliveryType === 'inside' ? 60 : 120

  const handleOrder = async () => {
    try {
      const values = await form.validateFields()

      const payload = {
        full_name: values.full_name,
        address: values.address,
        phone: values.phone,
        orderImage: cartItems[0]?.image || '',
        subTotal: total,
        total: total + deliveryCharge,
        shippingCost: deliveryCharge,
        products: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          size: item.size,
          price: item.price,
          quantity: item.quantity
        }))
      }

      const res = await addOrder({ body: payload }).unwrap()

      if (res.success) {
        Swal.fire({
          title: 'Congratulations!',
          text: 'Order placed successfully!',
          icon: 'success',
          confirmButtonText: 'Okay',
          confirmButtonColor: '#e75480',
          allowOutsideClick: false,
        }).then((result) => {
          if (result.isConfirmed) {
            clearCart()
            form.resetFields()
            navigate.replace('/')
          }
        })

        clearCart()
        form.resetFields()
      }
    } catch (error) {
      message.error("Please complete the shipping information.")
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-5 pt-10 pb-44">
      <p className="text-xl font-bold mb-5">Checkout</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-lg font-medium text-gray-600 mb-6">1. Shipping Information</p>

            <Form
              form={form}
              layout="vertical"
              name='order'
              requiredMark={false}
              validateTrigger='onBlur'
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
                <Form.Item
                  name='full_name'
                  label={<span className="text-gray-600 font-medium">Full Name</span>}
                  rules={[{ required: true, message: 'Full name is required' }]}
                >
                  <Input
                    placeholder='Enter your full name'
                    size='large'
                    className='rounded-lg py-2 border-gray-300 hover:border-primary transition-all'
                  />
                </Form.Item>

                <Form.Item
                  name='phone'
                  label={<span className="text-gray-600 font-medium">Phone Number</span>}
                  rules={[
                    { required: true, message: 'Phone number is required' },
                    { pattern: /^[0-9+]{11,14}$/, message: 'Enter a valid phone number' }
                  ]}
                >
                  <Input
                    placeholder='Enter your phone number'
                    size='large'
                    className='rounded-lg py-2 border-gray-300 hover:border-primary transition-all'
                  />
                </Form.Item>
              </div>

              <Form.Item
                name='address'
                label={<span className="text-gray-600 font-medium">Full Address</span>}
                rules={[{ required: true, message: 'Shipping address is required' }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder='House, Road, Area...'
                  className='rounded-lg py-2 border-gray-300 hover:border-primary transition-all'
                />
              </Form.Item>
            </Form>

            <p className="text-lg font-medium text-gray-600 my-6">2. Shipping Area</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setDeliveryType('inside')}
                className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${deliveryType === 'inside'
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-100 hover:border-gray-200 bg-gray-50/30'
                  }`}
              >
                <p className={`font-bold ${deliveryType === 'inside' ? 'text-primary' : 'text-gray-800'}`}>Inside Dhaka</p>
                <p className="text-sm text-gray-500 mt-1">Charge: 60 Tk</p>
              </div>

              <div
                onClick={() => setDeliveryType('outside')}
                className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${deliveryType === 'outside'
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-100 hover:border-gray-200 bg-gray-50/30'
                  }`}
              >
                <p className={`font-bold ${deliveryType === 'outside' ? 'text-primary' : 'text-gray-800'}`}>Outside Dhaka</p>
                <p className="text-sm text-gray-500 mt-1">Charge: 120 Tk</p>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white p-8 rounded-xl border border-gray-100 sticky top-10 shadow-sm">
            <p className="text-xl font-bold mb-6">Order Summary</p>

            <div className="space-y-5 max-h-87.5 overflow-y-auto pr-2 mb-6 scrollbar-thin scrollbar-thumb-gray-200">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-lg border border-gray-100 shrink-0 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover object-top" />
                    </div>

                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-sm line-clamp-1">{item.name}</p>
                      <p className="text-[12px] text-gray-400">Size: {item.size}</p>

                      <div className="flex items-center justify-between mt-1">
                        <span className="font-bold text-gray-900">{item.price} Tk</span>

                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => Decrement(item.id, item.size)}
                            className="p-1 px-2 hover:bg-gray-100 hover:text-primary transition-colors cursor-pointer"
                          >
                            <BsDash size={14} />
                          </button>
                          <span className="px-2 text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => addItem(item)}
                            className="p-1 px-2 hover:bg-gray-100 hover:text-primary transition-colors cursor-pointer"
                          >
                            <BsPlus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <BsTrash3 size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <p className="text-gray-400">Your cart is empty</p>
                </div>
              )}
            </div>

            <Divider className="my-6" />

            <div className="space-y-3">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Subtotal</span>
                <span>{total} Tk</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Shipping Fee</span>
                <span>{deliveryCharge} Tk</span>
              </div>
              <Divider className="my-4" />
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span className="text-primary">{(total + deliveryCharge).toFixed(2)} Tk</span>
              </div>
            </div>

            <button
              disabled={cartItems.length === 0}
              onClick={handleOrder}
              className="w-full flex items-center justify-center gap-3 bg-primary text-white text-sm py-4 rounded-xl font-bold mt-8 shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Spin spinning={isLoading} indicator={<LoadingOutlined spin />} size="default" className='text-white!' />
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage