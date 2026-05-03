import { TProduct, TProductSize } from "@/types";
import { Button, Dropdown } from "antd";
import { ColumnsType } from "antd/es/table";
import { HiOutlineViewfinderCircle } from "react-icons/hi2";
import { EllipsisOutlined } from "@ant-design/icons";
import { TbDatabaseEdit } from "react-icons/tb";
import { RiDeleteBinLine } from "react-icons/ri";
import { getColumnSearchProps } from "@/utils/getColumnsSearchProps";


type menuProps = {
    record: TProduct;
    handleViewDetails: (record: TProduct) => void;
    handleEditProduct: (record: TProduct) => void;
    handleDeleteProduct: (record: TProduct) => void;
}

type props = {
    handleViewDetails: (record: TProduct) => void;
    handleEditProduct: (record: TProduct) => void;
    handleDeleteProduct: (record: TProduct) => void;
    setSearchText: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const actionMenu = ({ record, handleViewDetails, handleEditProduct, handleDeleteProduct }: menuProps) => {
    return [
        {
            key: 'view',
            label: 'View Details',
            className: 'actions',
            icon: <HiOutlineViewfinderCircle />,
            onClick: () => handleViewDetails(record),
        },
        {
            key: 'edit',
            label: 'Edit Product',
            className: 'actions',
            icon: <TbDatabaseEdit />,
            onClick: () => handleEditProduct(record),
        },
        {
            key: 'delete',
            label: 'Delete Product',
            className: 'actions',
            danger: true,
            icon: <RiDeleteBinLine />,
            onClick: () => handleDeleteProduct(record),
        }
    ]
};

export const baseColumns = ({ handleViewDetails, handleEditProduct, handleDeleteProduct, setSearchText }: props): ColumnsType<TProduct> => {
    return [
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Product Code</p>,
            dataIndex: "code",
            key: "code",
            width: 140,
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text}</p>,
            ...getColumnSearchProps({
                dataIndex: 'code',
                setSearchText,
                style: 'bg-primary',
            }),
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Product Name</p>,
            dataIndex: "name",
            key: "name",
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text}</p>,
            ...getColumnSearchProps({
                dataIndex: 'name',
                setSearchText,
                style: 'bg-primary',
            }),
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Product Price</p>,
            dataIndex: "price",
            key: "price",
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Discounted Price</p>,
            dataIndex: "discountedPrice",
            key: "discountedPrice",
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text || "-"}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Save Up To</p>,
            dataIndex: "saveUpTo",
            key: "saveUpTo",
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text || "-"}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Available Sizes</p>,
            dataIndex: "sizes",
            key: "sizes",
            ellipsis: true,
            render: (sizes: TProductSize[]) => <p className="truncate text-center">{sizes?.map((s) => s?.size).join(", ") || "-"}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Product Details</p>,
            dataIndex: "details",
            key: "details",
            ellipsis: true,
            render: (text: string) => <p className="text-center truncate w-100" title={text}>
                {text}
            </p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Product category</p>,
            dataIndex: "category",
            key: "category",
            ellipsis: true,
            render: (text: string) => <p className="truncate text-center">{text}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">In Stock</p>,
            dataIndex: "inStock",
            key: "inStock",
            ellipsis: true,
            render: (inStock: boolean) => <p className="truncate text-center">{inStock ? "Yes" : "No"}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center text-gray-600">Is New</p>,
            dataIndex: "isNew",
            key: "isNew",
            ellipsis: true,
            render: (isNew: boolean) => <p className="truncate text-center">{isNew ? "Yes" : "No"}</p>,
        },
        {
            title: <p className="text-nowrap font-semibold text-center uppercase text-gray-500">Actions</p>,
            key: 'action',
            align: "center",
            render: (_: unknown, record: TProduct) => {
                return (<Dropdown
                    menu={{ items: actionMenu({ record, handleViewDetails, handleEditProduct, handleDeleteProduct }) }}
                    trigger={['click']}
                    placement="bottomRight"
                >
                    <Button
                        icon={<EllipsisOutlined />}
                        onClick={(e) => e.preventDefault()} />
                </Dropdown>);
            }
        }
    ]
}