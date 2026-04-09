'use client'

import GlobalModal from '@/lib/modal/global.modal'
import { useDeletePackageByIdMutation } from '@/redux/api/features/package/packageApi'
import { Button, message, Modal, Tag, Tooltip } from 'antd'
import moment from 'moment'
import Image from 'next/image'
import React from 'react'
import { FaEdit, FaTrashAlt } from 'react-icons/fa'
import AddTourPackage from './AddPackage'
import { TravelPackage } from './type'
import { AiOutlineEnvironment } from 'react-icons/ai'
import { QuestionCircleOutlined } from '@ant-design/icons';

type props = {
  data: TravelPackage
}

export default function EditPackageCard({ data }: props) {
  const [deletePackageById, { isLoading: isDeleting }] =
    useDeletePackageByIdMutation()
  const [isEditing, setIsEditing] = React.useState(false)

  const handleDelete = async () => {
    Modal.confirm({
      title: 'Confirm Deletion',
      content: 'Are you sure you want to delete this Package?',
      okText: 'Delete',
      cancelText: 'Cancel',
      icon: <QuestionCircleOutlined style={{ color: '#FF4D4F' }} />,
      okButtonProps: {
        danger: true,
        loading: isDeleting,
      },
      onOk: async () => {
        try {
          await deletePackageById({
            packageId: data.id,
          }).unwrap()
          message.success('Package delete successfully!');
        } catch (error) {
          message.error('Failed to delete the package.');
        }
      },
    });
  }

  return (
    <div className='group relative w-full bg-white border border-blue-100 rounded-md p-2'>
      <div className='flex flex-col md:flex-row gap-6 items-center'>
        <div className='w-full md:w-48 h-40 shrink-0 overflow-hidden rounded-lg'>
          <Image
            src={
              data?.attachments[0] || 'https://via.placeholder.com/150'
            }
            width={200}
            height={200}
            alt={data.title}
            className='w-full h-full object-cover transition-transform! duration-700! group-hover:scale-110'
          />
        </div>

        <div className='grow w-full'>
          <Tag color={'blue'} className='mb-2! text-xs font-bold!'>
            {data?.packageType}
          </Tag>

          <div>
            <h3 className='text-xl text-secondary font-black leading-tight line-clamp-1'>
              {data.title}
            </h3>
            <div>
              <div className='flex items-center gap-1 mt-2'>
                <AiOutlineEnvironment />
                <p className='mb-1 text-sm font-medium'>{data?.places?.join(" , ") + " | " + data?.country}</p>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 mt-3 border-t border-blue-100'>
            <div>
              <p className='text-[10px] text-slate-400 font-bold uppercase'>
                Duration
              </p>
              <p className='text-sm font-bold mt-1 text-slate-700'>
                {data.duration || 'N/A'}
              </p>
            </div>

            <div>
              <p className='text-[10px] text-slate-400 font-bold uppercase'>
                Starting Price
              </p>
              <p className='text-sm mt-1 font-black text-secondary'>
                {data.startPrice?.toLocaleString()} ৳
              </p>
            </div>

            <div className='hidden sm:block'>
              <p className='text-[10px] text-slate-400 font-bold uppercase'>
                Last Updated
              </p>
              <p className='text-sm font-medium text-slate-700'>
                {data.lastUpdatedDate
                  ? moment(data.lastUpdatedDate).fromNow()
                  : 'Never'}
              </p>
            </div>
          </div>
        </div>

        <div className='flex md:flex-col gap-2 w-full md:w-auto border-t md:border-t-0 md:border-l border-emerald-50 pt-4 md:pt-0 md:pl-6'>
          <Tooltip title='Edit Post'>
            <Button
              onClick={() => setIsEditing(true)}
              className='bg-blue-50! text-secondary! rounded-sm! hover:bg-secondary! hover:text-white! transition-all! duration-400! p-6!'
              icon={<FaEdit className='text-xl' />}
            />
          </Tooltip>

          <Tooltip title='Delete Post'>
            <Button
              onClick={handleDelete}
              disabled={isDeleting}
              className='bg-red-50! text-red-400! rounded-sm! hover:bg-red-400! hover:text-white! transition-all! duration-400! p-6!'
              icon={<FaTrashAlt className='text-xl' />}
            />
          </Tooltip>
        </div>
      </div>

      {isEditing && (
        <GlobalModal
          title=''
          showModal={() => setIsEditing(!isEditing)}
          isModalOpen={isEditing}
          width='70%'
          ModalBody={
            <AddTourPackage
              EditData={data}
              isEditMode={true}
              showModal={() => setIsEditing(!isEditing)}
            />
          }
        />
      )}
    </div>
  )
}
