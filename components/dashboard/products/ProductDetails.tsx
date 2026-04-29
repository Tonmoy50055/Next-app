import { TProduct } from "@/types";
import Image from "next/image";

type props = {
    record: TProduct;
}

const ProductDetails = ({ record }: props) => {
    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="relative w-full h-100 rounded-xl overflow-hidden border">
                        <Image
                            src={record?.images[0]}
                            alt={record?.name}
                            fill
                            unoptimized
                            className="object-cover"
                        />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        {record?.images?.slice(1)?.map((img, i) => (
                            <div key={i} className="relative h-24 rounded-lg overflow-hidden border">
                                <Image src={img} alt={`img-${i}`} fill unoptimized className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-2xl font-heading font-semibold text-gray-900">
                            {record?.name}
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">Code: {record?.code}</p>

                        <div className="flex gap-2 mt-3">
                            {record?.isNew && (
                                <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                                    New
                                </span>
                            )}
                            {record?.inStock ? (
                                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                    In Stock
                                </span>
                            ) : (
                                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                                    Out of Stock
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3">
                        {record?.discountedPrice ? (
                            <>
                                <span className="text-2xl font-bold text-primary">
                                    ৳{record?.discountedPrice}
                                </span>
                                <span className="line-through text-gray-400">
                                    ৳{record?.price}
                                </span>
                                {record?.saveUpTo && (
                                    <span className="text-sm text-green-600">
                                        Save ৳{record?.saveUpTo}
                                    </span>
                                )}
                            </>
                        ) : (
                            <span className="text-2xl font-bold text-primary">
                                ৳{record?.price}
                            </span>
                        )}
                    </div>

                    {/* Category */}
                    <div className="text-sm text-gray-600">
                        <p>
                            Category: <span className="font-medium">{record?.category}</span>
                        </p>
                        {record?.specialCategory && (
                            <p>
                                Special: <span className="font-medium">{record?.specialCategory}</span>
                            </p>
                        )}
                    </div>

                    {/* Sizes */}
                    <div>
                        <p className="text-sm font-medium mb-2">Available Sizes</p>
                        <div className="flex gap-2 flex-wrap">
                            {record?.sizes?.map((s) => (
                                <span
                                    key={s.size}
                                    className={`px-3 py-1 border rounded-md text-sm ${s.isAvailable
                                            ? 'bg-gray-100 text-gray-800'
                                            : 'bg-gray-50 text-gray-400 line-through'
                                        }`}
                                >
                                    {s.size}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="border-t pt-4">
                        <p className="text-sm font-medium mb-2">Details</p>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {record?.details}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails