'use client'

import AddProduct from "@/components/dashboard/products/AddProduct";
import GlobalModal from "@/components/shared/GlobalModal";
import { useDeleteProductMutation, useGetCategoryQuery, useGetFilteredProductsQuery, useGetProductsQuery, useGetSpecialCategoryQuery } from "@/redux/api/features/product/productApi";
import { useEffect, useState } from "react";
import { GoPlus } from "react-icons/go";
import { TProduct } from './../../../../../types';
import { baseColumns } from "@/components/Table/base.columns";
import { message, Modal, Table } from "antd";
import ProductDetails from "@/components/dashboard/products/ProductDetails";
import { QuestionCircleOutlined } from '@ant-design/icons';
import { buildQueryString } from "@/utils/utils";
import FilterChips from "@/components/shared/FilterChips";
import { useCategoriesStore } from "@/zustand/useCategoriesStore";

const page = () => {
    const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
    const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
    const [isViewDetailsModalOpen, setIsViewDetailsModalOpen] = useState(false);

    const { data: categories } = useGetCategoryQuery({})
    const { data: specialCategories } = useGetSpecialCategoryQuery({})

    const [record, setRecord] = useState<TProduct | null>(null);
    const [paginationProps, setPaginationProps] = useState({ page: 0, size: 10 });
    const [tableKey, setTableKey] = useState(0);
    const [searchText, setSearchText] = useState<Record<string, string>>({});
    const [searchParams, setSearchParams] = useState('');
    const { setCategories, setSpecialCategories } = useCategoriesStore();

    useEffect(() => {
        const categoriesData = categories?.replyMessage || [];
        const specialCategoriesData = specialCategories?.replyMessage || [];

        const categoriesOptions = categoriesData?.map((category: any) => ({
            label: category.name,
            value: category.name,
        }));

        const specialCategoriesOptions = specialCategoriesData?.map((category: any) => ({
            label: category.name,
            value: category.name,
        }));

        setCategories(categoriesOptions);
        setSpecialCategories(specialCategoriesOptions);
    }, [categories, specialCategories])

    useEffect(() => {
        const handler = setTimeout(() => {
            const searchTextQuery = buildQueryString(searchText as Record<string, string>);

            if (searchTextQuery) {
                const finalQuery = [searchTextQuery]
                    .filter(Boolean)
                    .join("&");

                setSearchParams(finalQuery);
            } else {
                setSearchParams('');
            }
        }, 500);

        return () => clearTimeout(handler);
    }, [searchText]);

    const hasSearch = Boolean(searchParams);
    const mainQuery = useGetProductsQuery(
        { page: paginationProps.page, size: paginationProps.size },
        { skip: hasSearch });
    const filterQuery = useGetFilteredProductsQuery(
        { page: paginationProps.page, size: paginationProps.size, searchParams },
        { skip: !hasSearch });


    const products = searchParams && filterQuery ? filterQuery?.data?.replyMessage?.content : mainQuery.data?.replyMessage?.content;
    const totalElement = searchParams && filterQuery ? filterQuery?.data?.replyMessage?.totalElements : mainQuery.data?.replyMessage?.totalElements;
    const loading = searchParams && filterQuery ? filterQuery?.isLoading : mainQuery.isLoading;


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

            {Object.keys(searchText).length > 0 &&
                <FilterChips
                    searchText={searchText}
                    setSearchText={setSearchText}
                    setTableKey={setTableKey}
                />
            }

            <div className="mt-5 w-full p-5">
                <Table<TProduct>
                    key={tableKey}
                    columns={baseColumns({ handleViewDetails, handleEditProduct, handleDeleteProduct, setSearchText })}
                    dataSource={products}
                    rowKey={(record) => record.id}
                    loading={loading}
                    className="w-full! overflow-x-auto! bg-white! rounded-lg! p-2!"
                    scroll={{ x: true }}
                    bordered
                    pagination={{
                        current: paginationProps.page + 1,
                        pageSize: paginationProps.size,
                        total: totalElement || 0,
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