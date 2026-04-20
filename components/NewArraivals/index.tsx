import Image from "next/image"
import ProductImage from "@/public/media/product/product_img.png"
import { FiArrowRight } from "react-icons/fi"
import { GoHeart } from "react-icons/go"
import { cn } from "@/lib/utils"


const ProductCard = ({ className }: any) => {
  return (
    <div className={cn(className, "cursor-pointer hover:scale-95 transition-all! duration-300! ease-in-out")}>
      <div className="relative w-56 rounded-lg overflow-hidden">
        <Image
          src={ProductImage}
          alt="Product Image"
          className="w-full h-full"
        />
        <div className="bg-white rounded-full text-primary p-2 absolute top-2 right-2">
          <GoHeart />
        </div>
      </div>
      <div className="mt-3">
        <p className="font-medium text-foreground">Linen Blend Blazer</p>
        <p className="mt-1 font-extrabold text-foreground">৳ 10,000</p>
      </div>
    </div>
  )
}

const NewArraivals = () => {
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

        <div className="flex items-center justify-center gap-5 mt-8">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard className="hidden 2xl:inline-block" />
        </div>
      </div>
    </section>
  )
}

export default NewArraivals