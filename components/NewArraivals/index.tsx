import Image from "next/image"
import ProductImage from "@/public/media/product/product_img.png"
import { FiArrowRight } from "react-icons/fi"
import { GoHeart } from "react-icons/go"
import { cn } from "@/lib/utils"
import { TProduct } from '@/types';
import Link from "next/link"

type cardProps = {
  className?: string;
  product: TProduct;
};

const ProductCard = ({ className, product }: cardProps) => {

  return (
    <Link href={`/product-details/${product.id}`}>
      <div
        className={cn(className, "cursor-pointer hover:scale-95 transition-all! duration-300! ease-in-out")}
      >
        <div className="relative w-56 rounded-lg overflow-hidden">
          <Image
            src={product?.images[0] || ProductImage}
            alt="Product Image"
            className="w-full h-full"
            width={224}
            height={224}
          />
          <div className="bg-white rounded-full text-primary p-2 absolute top-2 right-2">
            <GoHeart />
          </div>
        </div>
        <div className="mt-3">
          <p className="font-medium text-foreground">{product.name}</p>
          <p className="mt-1 font-extrabold text-foreground">৳ {product.price?.toLocaleString()}</p>
        </div>
      </div>
    </Link>
  )
}


const NewArraivals = async () => {
  let allProducts = [];

  try {
    const res = await fetch(
      `https://clothing-app-backend-l2bf.onrender.com/api/product/get-all-products`,
      { cache: 'no-store' }
    )

    const contentType = res.headers.get("content-type")

    if (res.ok && contentType && contentType.includes("application/json")) {
      const result = await res.json()
      allProducts = result?.replyMessage?.content || []
    }
  } catch (error) {
    console.error("Error fetching products:", error)
  }



  return (
    <section className="w-full my-8 px-4">
      <div className="max-w-screen-2xl mx-auto bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between gap-5">
          <p className="text-lg font-semibold text-foreground">New Arrivals</p>
          <div className="flex items-center gap-1 text-sm text-primary font-medium cursor-pointer">
            View all
            <FiArrowRight />
          </div>
        </div>

        <div className="flex items-center justify-start gap-5 mt-8">
          {allProducts.map((product: TProduct) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewArraivals