import { pendingOrder } from "@/types"

type props = {
    order:pendingOrder|null
} 

const Orderdetailsbody = ({ order }: props) => {
    if (!order) return <p>No order data</p>
    return (

        <div className="space-y-4">
            <div className="flex gap-5">
                <span className="font-medium">Customer:</span>
                <span>{order.full_name}</span>
            </div>

            <div className="flex gap-5">
                <span className="font-medium">Phone:</span>
                <span>{order.phone}</span>
            </div>

            <div className="flex  gap-5">
                <span className="font-medium">Address:</span>
                <span>{order.address}</span>
            </div>

            <div className="flex gap-5">
                <span className="font-medium">Status:</span>
                <span className={` px-2  rounded-sm ${order.orderStatus === "DELIVERED" ? "bg-green-100 text-green-600"
                    : order.orderStatus === "PENDING"
                        ? "bg-orange-100 text-orange-600" : "bg-red-100 text-red-600" 
                                                                                              
                  }`}>{order.orderStatus}</span>
            </div>

            <div>
                <p className="font-medium mb-2">Products:</p>
                {order.products?.map((p, i: number) => (
                    <div key={i} className="bg-gray-100 p-2 flex flex-col gap-3 rounded mb-2">
                        <p className="font-semibold">Name: <span className="font-normal">{p.name}</span></p>
                        <p className="font-semibold">Size: <span className="font-normal">{p.size}</span></p>
                        <p className="font-semibold">Quantity: <span className="font-normal">{p.quantity}</span></p>
                        <p className="font-semibold">Price: <span className="font-normal">{p.price}</span></p>

                    
                    </div>
                ))}
            </div>

            <div className="flex gap-5">
                <span className="font-medium">Total:</span>
                <span>{order.total}</span>
            </div>
        </div>


    )


}  


export default Orderdetailsbody