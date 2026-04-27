'use client'

import AddProduct from "@/components/dashboard/products/AddProduct";
import GlobalModal from "@/components/shared/GlobalModal";
import { useState } from "react";
import { GoPlus } from "react-icons/go";


const page = () => {
    const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);

    return (
        <div className="bg-[#FBEEEF] w-full h-full rounded-lg">
            <div className="p-5">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-lg font-sans font-medium text-primary">Manage Products</p>
                        <p className="text-sm text-gray-500 mt-1">
                            Organize, update, and monitor your product listings with ease.
                        </p>
                    </div>

                    <button
                    onClick={()=> setIsAddProductModalOpen(true)} 
                    className="bg-primary flex items-center gap-1 px-3.5 py-2 text-white font-medium text-sm rounded-full cursor-pointer active:scale-95 transition-all duration-300">
                        <GoPlus />
                        Add Product
                    </button>
                </div>
            </div>

            <GlobalModal
                isModalOpen={isAddProductModalOpen}
                showModal={() => setIsAddProductModalOpen(false)}
                ModalBody={
                    <AddProduct />
                }
                width="55%"
                centered={false}
            />
        </div>
    )
}

export default page