'use client';

import { TProduct } from "@/types";
import { useCartStore } from "@/zustand/useCartStore";
import { message } from "antd";
import Image from "next/image";
import { useState } from "react";


const ProductDetailsClient = ({ product }: { product: TProduct }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(product?.images?.[0]);

  const { addItem, setIsDrawerOpen } = useCartStore();

  const hasDiscount = product?.discountedPrice && product?.discountedPrice < product?.price;

  const handleAddToCart = () => {
    if (!selectedSize || !product?.inStock) {
      message.warning("Please select a size and ensure the product is in stock.");
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: product.images?.[0] || "",
    });
    setIsDrawerOpen(true);
  }

  return (
    <div className="max-w-7xl h-full mx-auto px-5 pt-10 pb-44">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="relative w-full h-full rounded-2xl overflow-hidden border bg-[#E6E7E2]">
            <Image
              src={activeImage}
              alt={product?.name}
              fill
              className="object-contain hover:scale-105 transition duration-500"
            />

            {product?.isNew && (
              <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full">
                NEW
              </span>
            )}

            {hasDiscount && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
                SALE
              </span>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            {product?.images?.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`relative w-20 h-20 rounded-lg cursor-pointer overflow-hidden border 
                  ${activeImage === img ? "border-black" : "border-gray-200"}
                `}
              >
                <Image src={img} alt="thumb" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            {product?.category}
          </p>

          <h1 className="text-2xl font-semibold">{product?.name}</h1>

          <div className="flex items-center gap-3 mt-5">
            {hasDiscount ? (
              <>
                <span className="text-2xl font-bold text-red-500">
                  ৳ {product?.discountedPrice}
                </span>
                <span className="line-through text-gray-400">
                  ৳ {product?.price}
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold">
                ৳ {product?.price}
              </span>
            )}
          </div>

          {product?.saveUpTo && (
            <p className="text-sm text-green-600">
              Save up to ৳ {product?.saveUpTo}
            </p>
          )}


          <div className="mt-10">
            <p className="font-medium mb-2">Select Size</p>

            <div className="flex gap-2 flex-wrap">
              {product?.sizes?.map((s) => (
                <button
                  key={s.size}
                  disabled={!s.isAvailable}
                  onClick={() => setSelectedSize(s.size)}
                  className={`px-4 py-2 rounded-lg cursor-pointer border text-sm transition-all! duration-300!
                    ${selectedSize === s.size
                      ? "bg-primary text-white"
                      : "border-gray-300"
                    }
                    ${!s.isAvailable
                      ? "opacity-40 cursor-not-allowed"
                      : "hover:bg-primary hover:text-white"
                    }
                  `}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          <p className={`text-sm mt-12 ${product?.inStock ? "text-green-600" : "text-red-500"}`}>
            {product?.inStock ? "In Stock" : "Out of Stock"}
          </p>

          <button
            onClick={handleAddToCart}
            className="mt-2 bg-primary text-white font-medium py-3 rounded-xl cursor-pointer active:scale-90 transition-all! duration-300!"
          >
            Add to Cart
          </button>

          <div className="border-t pt-5 mt-5" />

          <div>
            <p className="font-semibold mb-2">Product Details</p>
            <p className="text-gray-600 leading-relaxed text-sm">
              {product?.details}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsClient;