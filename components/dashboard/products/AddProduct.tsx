'use client'

import { Form, FormInput } from "@/components/Form"
import FormFileUpload from "@/components/Form/FormFileUpload"
import { useAddProductMutation, useUpdateProductMutation } from "@/redux/api/features/product/productApi"
import { ProductSchema } from "@/schema/product.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { message, Spin, Switch } from "antd"
import { useEffect, useState } from "react"
import { LoadingOutlined } from '@ant-design/icons';
import { useCategoriesStore } from "@/zustand/useCategoriesStore"
import FormSelect from "@/components/Form/FormSelect"

type props = {
    showModal: () => void;
    record?: any | null;
}

const AddProduct = ({ showModal, record }: props) => {
    const [inStock, setInStock] = useState(false)
    const [isNew, setIsNew] = useState(false)

    const sizesList = ['XS', 'S', 'M', 'XL', 'XXL']

    const [sizes, setSizes] = useState(
        sizesList.map((s) => ({
            size: s,
            isAvailable: false,
        }))
    )

    useEffect(() => {
        if (record) {
            setInStock(record.inStock);
            setIsNew(record.isNew);
            if (record?.sizes && Array.isArray(record.sizes)) {
                setSizes((prev) =>
                    prev.map((item) => ({
                        ...item,
                        isAvailable: record.sizes.some(
                            (s: any) => s.size === item.size
                        ),
                    }))
                );
            }
        }
    }, [record])

    const [addProduct, { isLoading }] = useAddProductMutation();
    const [updateProduct, { isLoading: isProductUpdating }] = useUpdateProductMutation();

    const { categories, specialCategories } = useCategoriesStore();

    const handleSizeClick = (clickedSize: string) => {
        setSizes((prev) =>
            prev.map((item) =>
                item.size === clickedSize
                    ? { ...item, isAvailable: !item.isAvailable }
                    : item
            )
        );
    }

    const isUpdating = record?.id ? true : false;

    const submitHandler = async (data: any) => {
        const formData = new FormData();

        const selectedSizes = sizes.filter(s => s.isAvailable)
        const { images, ...rest } = data;
        const { images: _, ...recordWithoutImages } = record || {};

        const uploadedFiles: File[] = []
        const existingUrls: string[] = []

        images?.forEach((item: any) => {
            // Case A: Backend URL string
            if (typeof item === 'string') {
                existingUrls.push(item);
                return;
            }

            // Case B: AntD UploadFile with URL (existing image)
            if (item?.url && typeof item.url === 'string') {
                existingUrls.push(item.url);
                return;
            }

            // Case C: AntD UploadFile (new upload)
            if (item?.originFileObj instanceof File) {
                uploadedFiles.push(item.originFileObj);
                return;
            }

            // Case D: Direct File object
            if (item instanceof File) {
                uploadedFiles.push(item);
            }
        });

        const payload = {
            ...(isUpdating ? recordWithoutImages : {}),
            ...rest,
            inStock,
            isNew,
            sizes: selectedSizes,
            images: existingUrls,
        }

        formData.append('product', JSON.stringify(payload));

        uploadedFiles.forEach((file) => {
            formData.append('images', file);
        });

        try {
            if (isUpdating) {
                await updateProduct({ body: formData, productId: record?.id }).unwrap();
            } else {
                await addProduct({ body: formData }).unwrap();
            }

            message.success(`Product ${isUpdating ? 'update' : 'added'} successfully`);
            showModal()
        } catch (error) {
            message.error(`Failed to ${isUpdating ? 'update' : 'add'} product!`);
            console.log("Error: ", error);
        }
    }

    return (
        <div className='w-full h-full p-3'>
            <div className='mb-4'>
                <p className='text-xl font-semibold'>{isUpdating ? 'Update' : 'Add'} Product</p>
                <p className="text-sm text-gray-500">Fill in product details below</p>
            </div>

            <div className="w-full bg-white mt-10">
                <Form
                    id="add-product"
                    onSubmit={submitHandler}
                    defaultValues={record || {}}
                    resolver={zodResolver(ProductSchema)}
                    mode="onChange"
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

                                <div className="col-span-2">
                                    <FormInput
                                        type="text"
                                        label="Product Code"
                                        name="code"
                                        placeholder="TSHIRT-001"
                                    />
                                </div>

                                <FormSelect
                                    label="Category"
                                    name="category"
                                    placeholder="Select a category"
                                    options={categories as any}
                                />

                                <FormSelect
                                    label="Special Category"
                                    name="specialCategory"
                                    placeholder="Select a special category"
                                    options={specialCategories as any}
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
                                name="images"
                                label="Upload Images"
                                acceptTypes=".png,.jpg,.jpeg"
                                multiple={true}
                                className="w-full"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full h-12 bg-primary text-white font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md hover:bg-pink-600 transition-all cursor-pointer"
                                disabled={isLoading}
                            >
                                <Spin
                                    className="text-white!"
                                    indicator={<LoadingOutlined spin />}
                                    spinning={isLoading || isProductUpdating}
                                />
                                {isUpdating ? 'Update Product' : 'Create Product'}
                            </button>
                        </div>

                    </div>
                </Form>
            </div>
        </div>
    )
}

export default AddProduct