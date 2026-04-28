'use client'

import { Form, FormInput } from "@/components/Form"
import FormFileUpload from "@/components/Form/FormFileUpload"
import { useAddProductMutation } from "@/redux/api/features/product/productApi"
import { ProductSchema } from "@/schema/product.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Switch } from "antd"
import { useState } from "react"

const AddProduct = () => {
    const [inStock, setInStock] = useState(false)
    const [isNew, setIsNew] = useState(false)

    const sizesList = ['XS', 'S', 'M', 'XL', 'XXL']

    const [sizes, setSizes] = useState(
        sizesList.map((s) => ({
            size: s,
            isAvailable: false,
        }))
    )

    const [addProduct, { isLoading }] = useAddProductMutation();

    const handleSizeClick = (clickedSize: string) => {
        setSizes((prev) =>
            prev.map((item) =>
                item.size === clickedSize
                    ? { ...item, isAvailable: !item.isAvailable }
                    : item
            )
        );
    }


    const submitHandler = (data: any) => {
        const selectedSizes = sizes.filter(s => s.isAvailable)

        const payload = {
            ...data,
            inStock,
            isNew,
            sizes: selectedSizes
        }

        console.log('PAYLOAD: ', payload)
    }

    return (
        <div className='w-full h-full p-3'>
            <div className='mb-4'>
                <p className='text-xl font-semibold'>Add New Product</p>
                <p className="text-sm text-gray-500">Fill in product details below</p>
            </div>

            <div className="w-full bg-white mt-10">
                <Form
                    id="add-product"
                    onSubmit={submitHandler}
                    resolver={zodResolver(ProductSchema)}
                >
                    <div className="space-y-8">
                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                                Basic Information
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <FormInput
                                        type="text"
                                        label="Product Name"
                                        name="name"
                                        placeholder="Premium Cotton T-Shirt"
                                    />
                                </div>

                                <FormInput
                                    type="text"
                                    label="Product Code"
                                    name="code"
                                    placeholder="TSHIRT-001"
                                />

                                <FormInput
                                    type="text"
                                    label="Category"
                                    name="category"
                                    placeholder="Clothing"
                                />

                                <div className="col-span-2">
                                    <FormInput
                                        type="text"
                                        label="Product Details"
                                        name="details"
                                        placeholder="High-quality cotton t-shirt with comfortable fit"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                                Pricing
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <FormInput
                                    label="Price"
                                    name="price"
                                    type="number"
                                    placeholder="1200"
                                />
                                <FormInput
                                    label="Discounted Price"
                                    name="discountedPrice"
                                    type="number"
                                    placeholder="1000"
                                />

                                <FormInput
                                    label="Save Up To"
                                    name="saveUpTo"
                                    type="number"
                                    placeholder="200"
                                />
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                                Inventory & Status
                            </p>

                            <div className="flex gap-10">
                                <div className="flex items-center gap-3">
                                    <Switch checked={inStock} onChange={setInStock} />
                                    <span className="text-sm">In Stock</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Switch checked={isNew} onChange={setIsNew} />
                                    <span className="text-sm">Mark as New</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                                Available Sizes
                            </p>

                            <div className="flex gap-3 flex-wrap">
                                {sizes.map((item) => (
                                    <button
                                        type="button"
                                        key={item.size}
                                        onClick={() => handleSizeClick(item.size)}
                                        className={`px-4 py-1.5 rounded-full border text-sm transition-all
                                            ${item.isAvailable
                                                ? 'bg-primary text-white border-primary'
                                                : 'hover:bg-gray-100'
                                            }`}
                                    >
                                        {item.size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                                Product Media
                            </p>

                            <FormFileUpload
                                name="attachments"
                                label="Upload Images"
                                acceptTypes=".png,.jpg,.jpeg"
                                multiple={true}
                                className="w-full"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full h-12 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 transition-all"
                            >
                                Create Product
                            </button>
                        </div>

                    </div>
                </Form>
            </div>
        </div>
    )
}

export default AddProduct