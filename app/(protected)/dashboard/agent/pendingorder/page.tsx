'use client'
import { Table } from "antd"
// import OrderDetailsModal from "@/components/OrderdetailModal"
import { useState } from "react"
import { useGetOrderdataQuery } from "@/redux/api/features/orders/ordersApi"
import GlobalModal from "@/components/shared/GlobalModal";
import Orderdetailsbody from "@/components/dashboard/orders/orderdetailsbody";
import { pendingOrder } from "@/types";
const Agentpanel = () => {
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedOrder, setSelectedOrder] = useState<pendingOrder|null>(null)

    const { data, isLoading, error } = useGetOrderdataQuery()



    const handleView = (record: any) => {
        const original = data?.replyMessage?.content?.find(
            (item: pendingOrder) => item.id === record.key
        )

        setSelectedOrder(original || null)
        setModalOpen(true)
    }

    //
    const formatDate = (dateString: string) => {
        if (!dateString) return { date: 'N/A', time: 'N/A' };
        const date = new Date(dateString.replace(' ', 'T'));
        return {
            date: date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),
            time: date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            }),
        };
    };



    const tableData = data?.replyMessage?.content?.map((item: pendingOrder, index: number) => {
        const formatted = formatDate(item.createdDate)
        return {
            key: item.id,
            serial: index + 1,
            orderDate: `${formatted.date}  ${formatted.time}`,
            customer: item.full_name,
            products:item.products,
            productName: item.products.map((p: any) => p.name).join(' , '),
            status: item.orderStatus,
            address: item.address,
            phone: item.phone,
            total: `BDT ${item.total}`,
        }


    })


    const columns = [
        {
            title: "Order No",
            dataIndex: "serial",
            // key: "serial",
            width: 80

        },
        {
            title: "Order Date",
            dataIndex: "orderDate",
            key: "orderDate",
            width: 150
        },
        {
            title: "Customer",
            dataIndex: "customer",
            key: "customer",
            width: 150

        },
        {
            title: "Product",
            dataIndex: "productName",
            key: "productName",
            width: 150

        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            width: 50,
            render: (status: string) => {
                const color =
                    status === "DELIVERED"
                        ? 'bg-green-100 text-green-600'
                        : status === "PENDING"
                            ? "bg-orange-100 text-orange-600"
                            : 'bg-red-100 text-red-600'

                return (
                    <span className={` px-2 text-center rounded-sm py-2 ${color}`}>
                        {status}
                    </span>
                )

            }


        },
        {
            title: "Address",
            dataIndex: "address",
            key: "address",
            width: 150

        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone",
            width: 50

        },

        {
            title: "Total",
            dataIndex: "total",
            key: "total",
            width: 100

        },
        {
            title: (<div className="text-center ">
                <span className=""> Action</span>
            </div>),
            dataIndex: "action",
            key: "action",
            width: 100,
            render: (_: any, record: any) => (
                <div className="flex gap-3 justify-center">
                    <span
                        onClick={() => handleView(record)}
                        className="  px-3 2xl:px-5 py-2 bg-blue-200 cursor-pointer text-blue-400 rounded-lg"
                    >
                        View
                    </span>
                    {record?.status === "PENDING" && (<span className="  px-3 2xl:px-5  py-2 bg-green-200 cursor-pointer text-green-500 rounded-lg">
                        Confirm
                    </span>)}


                    {record?.status === "PENDING" && <span className="px-3 2xl:px-5  py-2 bg-red-200 cursor-pointer text-red-400 rounded-lg">
                        Reject
                    </span>}
                </div>
            )

        },

    ]

    return (

        <div className="bg-[#FBEEEF] w-full h-full  rounded-lg ">
            <div className="w-full mt-5  md:p-6 md:rounded-lg ">

                <div className="p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-lg font-sans font-medium text-primary">Pending orders</p>
                            <p className="text-sm text-gray-500 mt-1">
                                Organize, update, and monitor your product listings with ease.
                            </p>
                        </div>

                    </div>
                </div>
                <div className="mt-5 w-full p-5">
                    <Table
                        className="w-full! overflow-x-auto! bg-white! rounded-lg! p-2!"
                        columns={columns}
                        dataSource={tableData}
                        scroll={{ x: 'max-content' }}
                        pagination={{ pageSize: 10 }}
                        bordered
                    />

                </div>

                <GlobalModal
                    title={<span className="text-[25px]">Order Details</span>}
                    isModalOpen={modalOpen}
                    showModal={() => setModalOpen(false)}
                    ModalBody={<Orderdetailsbody order={ selectedOrder} />}
                />


            </div>
        </div>


    )

}
export default Agentpanel