'use client'

import Image from 'next/image'
import { Drawer, Divider } from "antd"
import { useState } from "react"
import { BsHandbag, BsTrash3, BsPlus, BsDash } from "react-icons/bs"
import { useCartStore } from "@/zustand/useCartStore"
import { useRouter } from 'next/navigation';

const navActionClass = "p-3 cursor-pointer bg-gray-100 rounded-xl border border-transparent hover:border-primary group active:scale-90 transition-all duration-300 relative"
const navActionItemClass = "text-gray-900 text-xl group-hover:text-primary transition-all duration-300"


const AddToCart = () => {
    const router = useRouter();

    const { cartItems, removeItem, clearCart, addItem, getCartCount, getCartTotal, Decrement, isDrawerOpen, setIsDrawerOpen } = useCartStore()

    const count = getCartCount()
    const total = getCartTotal()

    const showDrawer = () => setIsDrawerOpen(true)
    const onClose = () => setIsDrawerOpen(false)

    const handleCheckoutClick = () => {
        setIsDrawerOpen(false)
        router.push('/checkout')
    }

    return (
        <>
            <div className={navActionClass} onClick={showDrawer}>
                <BsHandbag className={navActionItemClass} />
                {count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in">
                        {count}
                    </span>
                )}
            </div>

            <Drawer
                title={<span className="text-xl font-bold">Shopping Cart</span>}
                onClose={onClose}
                open={isDrawerOpen}
                width={500}
                extra={
                    cartItems.length > 0 && (
                        <button
                            onClick={clearCart}
                            className="text-red-500 text-sm font-medium hover:underline cursor-pointer transition-all! duration-300!"
                        >
                            Clear All
                        </button>
                    )
                }
            >
                <div className="flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                        {cartItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center opacity-60">
                                <BsHandbag size={48} className="mb-4 text-gray-300" />
                                <p className="text-gray-500 font-medium text-lg">Your cart is empty.</p>
                            </div>
                        ) : (
                            cartItems.map((item: any) => (
                                <div key={`${item.id}-${item.size}`} className="flex items-center gap-4 bg-gray-50 p-3 rounded-sm border border-gray-100">
                                    <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center text-[10px] text-gray-400 overflow-hidden relative">
                                        <Image src={item.image} alt={item.name} fill className="object-cover object-top" />
                                    </div>

                                    <div className="flex-1">
                                        <h4 className="font-semibold text-gray-800 leading-tight">{item.name}</h4>
                                        <p className="text-sm text-gray-500 mb-2">Size: {item.size}</p>

                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-primary">Tk {(item.price * item.quantity).toFixed(2)}</span>

                                            <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden">
                                                <button
                                                    onClick={() => Decrement(item.id, item.size)}
                                                    className="p-1 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
                                                >
                                                    <BsDash size={18} />
                                                </button>
                                                <span className="px-3 font-medium text-sm">{item.quantity}</span>
                                                <button
                                                    onClick={() => addItem(item)}
                                                    className="p-1 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
                                                >
                                                    <BsPlus size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id, item.size)}
                                        className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                                    >
                                        <BsTrash3 size={18} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    {cartItems.length > 0 && (
                        <div className="mt-auto pt-6">
                            <Divider className="my-4" />
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-500 font-medium">Subtotal</span>
                                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
                            </div>
                            <button 
                            onClick={handleCheckoutClick}
                            className="w-full bg-primary text-white py-3 cursor-pointer rounded-lg font-bold hover:opacity-90 active:scale-[0.98] transition-all">
                                Checkout Now
                            </button>
                        </div>
                    )}
                </div>
            </Drawer>
        </>
    )
}

export default AddToCart