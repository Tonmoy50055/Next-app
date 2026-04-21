'use client'

import { Form, FormInput } from "@/components/Form"
import FormFileUpload from "@/components/Form/FormFileUpload"
import { ProductSchema } from "@/schema/product.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Switch } from "antd"
import { useState } from "react"
import { FaStore } from "react-icons/fa6"

export default function AddPackage() {
  const [inStock, setInStock] = useState(false)
  const [isNew, setIsNew] = useState(false)

  const sizesList = ['XS', 'S', 'M', 'XL', 'XXL'];

  const [sizes, setSizes] = useState<
    { size: string; isAvailable: boolean }[]
  >(
    sizesList.map((s) => ({
      size: s,
      isAvailable: false,
    }))
  );

  const handleSizeClick = (clickedSize: string) => {
    setSizes((prev) =>
      prev.map((item) =>
        item.size === clickedSize
          ? { ...item, isAvailable: !item.isAvailable }
          : item
      )
    );
  };

  const submitHandler = () => {

  }

  return (
    <section>
      <div className='w-full h-full'>
        <div className='flex items-center gap-3 text-lg font-sans'>
          <FaStore />
          <p>Add New Product</p>
        </div>

        <div className="w-full p-5 bg-white mt-5 rounded-lg">
          <Form
            id="add-product"
            onSubmit={submitHandler}
            resolver={zodResolver(ProductSchema)}
          >
            <div className="mt-5 grid grid-cols-2 gap-3">
              <FormInput
                label="1. Product Name"
                name="name"
                type="text"
                placeholder="Premium Cotton T-Shirt"
              />
              <FormInput
                label="2. Product Code"
                name="code"
                type="text"
                placeholder="TSHIRT-001"
              />
              <FormInput
                label="3. Product Details"
                name="details"
                type="text"
                placeholder="High-quality cotton t-shirt with comfortable fit"
              />
              <FormInput
                label="4. Product Category"
                name="category"
                type="text"
                placeholder="Clothing"
              />
              <FormInput
                label="5. Product Price"
                name="price"
                type="number"
                placeholder="1200"
              />
              <FormInput
                label="5. Product Discounted Price"
                name="discountedPrice"
                type="number"
                placeholder="1000"
              />
              <FormInput
                label="6. Save Up To"
                name="saveUpTo"
                type="number"
                placeholder="200"
              />

              <div className="flex items-center gap-10 -mt-8 ml-3">
                <div>
                  <p className="text-gray-500 font-medium">7. Product In Stock</p>
                  <Switch className="w-16 mt-4!" value={inStock} onChange={(value) => setInStock(value)} />
                </div>
                <div>
                  <p className="text-gray-500 font-medium">8. Product Is New</p>
                  <Switch className="w-16 mt-4!" value={isNew} onChange={(value) => setIsNew(value)} />
                </div>
              </div>

              <div className="col-span-2">
                <p className="text-gray-500 font-medium">9. Product Size</p>

                <div className="flex items-center gap-4 mt-3">
                  {sizes.map((item) => (
                    <div
                      key={item.size}
                      onClick={() => handleSizeClick(item.size)}
                      className={`w-12 h-8 border rounded cursor-pointer flex items-center justify-center transition-all duration-300 ease-in-out
                        ${item.isAvailable
                          ? 'bg-primary text-white border-primary'
                          : 'hover:bg-primary hover:text-white'
                        }`}
                    >
                      {item.size}
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 mt-5">
                <FormFileUpload
                  name="attachments"
                  label="10. Upload Product Image"
                  acceptTypes=".png,.jpg,.jpeg,.pdf"
                  multiple={true}
                  className="w-full!"
                />
              </div>
            </div>
          </Form>
        </div>
      </div>
    </section>
  )
}
