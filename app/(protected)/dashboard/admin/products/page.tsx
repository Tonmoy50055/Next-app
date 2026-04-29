'use client'

import AddProduct from "@/components/dashboard/products/AddProduct";
import GlobalModal from "@/components/shared/GlobalModal";
import { useDeleteProductMutation, useGetProductsQuery } from "@/redux/api/features/product/productApi";
import { useState } from "react";
import { GoPlus } from "react-icons/go";
import { TProduct } from './../../../../../types';
import { baseColumns } from "@/components/Table/base.columns";
import { message, Modal, Table } from "antd";
import ProductDetails from "@/components/dashboard/products/ProductDetails";
import { QuestionCircleOutlined } from '@ant-design/icons';

const page = () => {
    const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
    const [isViewDetailsModalOpen, setIsViewDetailsModalOpen] = useState(false);

    const [record, setRecord] = useState<TProduct | null>(null);
    const [paginationProps, setPaginationProps] = useState({ page: 0, size: 10 });

    const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
    const { data, isLoading } = useGetProductsQuery({ page: paginationProps.page, size: paginationProps.size });
    const products = data?.replyMessage?.content || [];
    const totalElements = data?.replyMessage?.totalElements || 0;

    const handleViewDetails = (record: TProduct) => {
        setRecord(record);
        setIsViewDetailsModalOpen(true);
    }

    const handleEditProduct = (record: TProduct) => {
        setRecord(record);
        setIsAddProductModalOpen(true);
    }

    const handleDeleteProduct = (record: TProduct) => {
        Modal.confirm({
            title: 'Confirm Deletion',
            content: 'Are you sure you want to delete this product?',
            okText: 'Delete',
            cancelText: 'Cancel',
            icon: <QuestionCircleOutlined style={{ color: '#FF4D4F' }} />,
            okButtonProps: {
                danger: true,
                loading: isDeleting,
            },
            onOk: async () => {
                try {
                    await deleteProduct({ productId: record?.id }).unwrap();
                    message.success('Product deleted successfully!');
                } catch (error) {
                    message.error('Failed to delete the product');
                }
            },
        });
    }

    const showAddModal = () => {
        setRecord(null);
        setIsAddProductModalOpen(!isAddProductModalOpen);
    }
    const showDetailsModal = () => {
        setRecord(null);
        setIsViewDetailsModalOpen(!isViewDetailsModalOpen);
    }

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
                        onClick={() => setIsAddProductModalOpen(true)}
                        className="bg-primary flex items-center gap-1 px-3.5 py-2 text-white font-medium text-sm rounded-full cursor-pointer active:scale-95 transition-all duration-300">
                        <GoPlus />
                        Add Product
                    </button>
                </div>
            </div>

            <div className="mt-5 w-full p-5">
                <Table<TProduct>
                    columns={baseColumns({ handleViewDetails, handleEditProduct, handleDeleteProduct })}
                    dataSource={products}
                    rowKey={(record) => record.id}
                    loading={isLoading}
                    className="w-full! overflow-x-auto! bg-white! rounded-lg! p-2!"
                    scroll={{ x: true }}
                    bordered
                    pagination={{
                        current: paginationProps.page + 1,
                        pageSize: paginationProps.size,
                        total: totalElements || 0,
                        showSizeChanger: true,
                        pageSizeOptions: ['10', '20', '50', '100'],
                        position: ['bottomRight'],
                        onChange: (page, pageSize) => {
                            setPaginationProps({ page: page - 1, size: pageSize });
                        },
                        showTotal: (total) => `Total ${total} items`,
                    }}
                />
            </div>

            <GlobalModal
                isModalOpen={isAddProductModalOpen}
                showModal={showAddModal}
                ModalBody={
                    <AddProduct
                        record={record}
                        showModal={showAddModal}
                    />
                }
                width="55%"
                centered={false}
            />
            <GlobalModal
                isModalOpen={isViewDetailsModalOpen}
                showModal={showDetailsModal}
                ModalBody={
                    <ProductDetails
                        record={record as TProduct}
                    />
                }
                width="55%"
                centered={false}
            />
        </div>
    )
}

export default page