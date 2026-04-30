import { TProduct } from "@/types";
import ProductDetailsClient from "./ProductDetailsClient";

interface PageProps {
  params: Promise<{
    productCode: string
  }>
}

const demoData: TProduct = {
  "id": "69f324f51ee6b67b619cffc3",
  "name": "Printed Hooded T-shirt",
  "price": 12000,
  "code": "SHIRT-200",
  "sizes": [
    {
      "size": "XS",
      "isAvailable": true
    },
    {
      "size": "S",
      "isAvailable": true
    },
    {
      "size": "M",
      "isAvailable": true
    },
    {
      "size": "XL",
      "isAvailable": true
    },
    {
      "size": "XXL",
      "isAvailable": true
    }
  ],
  "details": "Black Tshirt for Men Brand Logo printed Regular length Hooded Short, Regular Sleeves Knitted Cotton fabric Disclaimer: The model is AI generated  Size & Fit Regular Fit The model (height 6') is wearing a size M  Material & Care 52% Cotton & 48% Polyester Machine Wash",
  "images": [
    "https://skyvoyagerbd-01.s3.ap-southeast-1.amazonaws.com/test/clothing/Screenshot 2026-04-30 154429.png",
    "https://skyvoyagerbd-01.s3.ap-southeast-1.amazonaws.com/test/clothing/Screenshot 2026-04-30 154413.png",
    "https://skyvoyagerbd-01.s3.ap-southeast-1.amazonaws.com/test/clothing/Screenshot 2026-04-30 154353.png",
    "https://skyvoyagerbd-01.s3.ap-southeast-1.amazonaws.com/test/clothing/Screenshot 2026-04-30 154333.png"
  ],
  "inStock": true,
  "isNew": true,
  "discountedPrice": 10000,
  "saveUpTo": 2000,
  "category": "Men",
  "specialCategory": null
}

const page = async ({ params }: PageProps) => {
  const { productCode } = await params;
  let product = [];

  try {
    const res = await fetch(
      `https://clothing-app-backend-l2bf.onrender.com/api/product/get-product-by-id/${productCode}`,
      { cache: 'no-store' }
    )

    const contentType = res.headers.get("content-type")

    if (res.ok && contentType && contentType.includes("application/json")) {
      const result = await res.json()
      product = result?.replyMessage || []
    }
  } catch (error) {
    console.error("Error fetching product details:", error)
  }

  return <ProductDetailsClient product={demoData} />;
}

export default page