export interface TProductSize {
  size: string;
  isAvailable: boolean;
}

export interface TProduct {
  id: string;

  name: string;
  code: string;

  price: number;
  discountedPrice?: number;
  saveUpTo?: number;

  sizes: TProductSize[];

  details: string;
  images: string[];

  category: string;
  specialCategory?: string | null;

  inStock: boolean;
  isNew: boolean;
}




interface orderProduct{
  id: string,
  name: string,
  size: string,
  price: string,
  quantity:string,

}
export interface pendingOrder{
  id: string,
  createdDate: string,
  full_name: string,
  products: orderProduct[],
  orderStatus: string,
  address: string,
  phone: string,
  total:number


}