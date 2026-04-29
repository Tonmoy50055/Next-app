'use client'

import { useAddCategoryMutation, useDeleteCategoryMutation, useGetCategoryQuery } from "@/redux/api/features/product/productApi";
import { message, Modal, Spin, Table } from "antd";
import { useState } from "react";
import { LoadingOutlined, QuestionCircleOutlined } from '@ant-design/icons';

const page = () => {
    const [category, setCategory] = useState('');
    const { data, isLoading } = useGetCategoryQuery({});
    const categories = data?.replyMessage || [];

    const [addCategory, { isLoading: isAddingCategory }] = useAddCategoryMutation();
    const [deleteCategory, { isLoading: isDeletingCategory }] = useDeleteCategoryMutation();

    const handleAddCategory = async () => {
        if (!category.trim()) return;

        try {
            await addCategory({ body: { name: category } }).unwrap();
            setCategory('');
            message.success('Category added successfully');
        } catch (error) {
            message.error('Failed to add category');
        }
    }

    const handleCategoryDelete = (categoryId: number) => {
        Modal.confirm({
            title: 'Confirm Deletion',
            content: 'Are you sure you want to delete this category?',
            okText: 'Delete',
            cancelText: 'Cancel',
            icon: <QuestionCircleOutlined style={{ color: '#FF4D4F' }} />,
            okButtonProps: {
                danger: true,
                loading: isDeletingCategory,
            },
            onOk: async () => {
                try {
                    await deleteCategory({ categoryId: categoryId }).unwrap();
                    message.success('Category deleted successfully!');
                } catch (error) {
                    message.error('Failed to delete the category');
                }
            },
        });
    }

    return (
        <div className="bg-[#FBEEEF] w-full h-full rounded-lg">
            <div className="mt-5 w-full p-5">
                <div className="bg-white rounded-lg p-3 mb-5">
                    <p className="text-xs mb-2 uppercase font-medium text-gray-600">Add New Category</p>
                    <div className="flex items-center gap-5">
                        <input
                            type="text"
                            placeholder="Category Name"
                            className="w-96 border p-2 rounded-lg"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                        <button
                            className="bg-primary flex items-center justify-center gap-2 text-white text-sm px-4 py-3 rounded-lg cursor-pointer active:scale-95 transition-all duration-300"
                            onClick={handleAddCategory}
                            disabled={isAddingCategory}
                        >
                            <Spin
                                className="text-white!"
                                indicator={<LoadingOutlined spin />}
                                spinning={isAddingCategory}
                            />
                            Add Category
                        </button>
                    </div>
                </div>

                <Table
                    columns={[
                        {
                            title: <p className="text-center">Category ID</p>,
                            dataIndex: 'id',
                            key: 'id',
                            render: (text) => <p className="text-center">{text}</p>,
                        },
                        {
                            title: <p className="text-center">Category Name</p>,
                            dataIndex: 'name',
                            key: 'name',
                            render: (text) => <p className="text-center">{text}</p>,
                        },
                        {
                            title: <p className="text-center">Actions</p>,
                            key: 'actions',
                            render: (data: any) => (
                                <div className="flex items-center justify-center gap-2">
                                    <button className="bg-red-400 text-white px-2 py-1 rounded text-sm cursor-pointer"
                                        onClick={() => handleCategoryDelete(data?.id)}
                                        disabled={isDeletingCategory}
                                    >
                                        Delete
                                    </button>
                                </div>
                            ),
                        }
                    ]}
                    dataSource={categories}
                    rowKey={(record: any) => record?.id}
                    loading={isLoading}
                    className="w-full! overflow-x-auto! bg-white! rounded-lg! p-2!"
                    scroll={{ x: true }}
                    bordered
                />
            </div>
        </div>
    )
}

export default page