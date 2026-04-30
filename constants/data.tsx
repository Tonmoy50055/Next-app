import DressImg from "../public/media/category/dress.png"
import TopsImg from "../public/media/category/tops.png"
import BottomsImg from "../public/media/category/bottoms.png"
import OutwareImg from "../public/media/category/outware.png"
import AccessoriesImg from "../public/media/category/accessories.png"
import BagsImg from "../public/media/category/bags.png"
import ShoesImg from "../public/media/category/shoes.png"

import { CiDeliveryTruck } from "react-icons/ci"
import { RiLoopLeftLine } from "react-icons/ri"
import { IoWalletOutline } from "react-icons/io5"


// Sample data
export const categories = [
  {
    title: "Dresses",
    img: DressImg,
  },
  {
    title: "Accessories",
    img: AccessoriesImg,
  },
  {
    title: "Tops",
    img: TopsImg,
  },
  {
    title: "Bottoms",
    img: BottomsImg,
  },
  {
    title: "Outerwear",
    img: OutwareImg,
  },
  {
    title: "Bags",
    img: BagsImg,
  },
  {
    title: "Shoes",
    img: ShoesImg,
  },
]

export const promoData = [
  {
    icon: CiDeliveryTruck,
    title: "Free Shipping",
    subTitle: "On orders over Tk 1000" 
  },
  {
    icon: RiLoopLeftLine,
    title: "Easy Returns",
    subTitle: "30-days return policy" 
  },
  {
    icon: IoWalletOutline,
    title: "Easy Returns",
    subTitle: "30-days return policy" 
  },
]


