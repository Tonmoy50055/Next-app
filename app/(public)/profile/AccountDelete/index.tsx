"use client";
import { useUserDeleteMutation } from '@/redux/api/features/myProfile/myProfileApi';
import { useAuthStore } from '@/zustand/useAuthStore';
import { Button, Modal } from 'antd';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';


const AccountDelete = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { user,logout } = useAuthStore((state) => state);
  const navigate = useRouter();
  const [deleteUser] = useUserDeleteMutation();

  // Function to show the modal
  const showModal = () => {
    setIsModalVisible(true);
  };

  // Function to handle modal close
  const handleClose = () => {
    setIsModalVisible(false);
  };

  // Function to handle account deletion logic
  const handleDelete = () => {
    deleteUser({ id: user?.userId });
    logout();
    navigate.replace('/login');
    setIsModalVisible(false);
  };

  return (
    <div className='flex flex-col items-center justify-center h-full'>
      {/* Initial Warning Text */}
      <div className='text-center w-full max-w-2xl mx-auto'>
        <p className='text-gray-800 text-base md:text-lg font-semibold mb-6'>
          Please ensure you're absolutely certain before taking this step. Your
          decision is final and cannot be reversed.
        </p>

        <p className='mt-4 text-red-600 text-base md:text-lg font-medium italic'>
          If you're certain, please proceed with caution.
        </p>

        {/* Delete Account Button */}
        <Button
          onClick={showModal}
          className='mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-16 rounded-lg shadow-2xl transition duration-300 transform hover:scale-105 focus:outline-none'
        >
          Delete Account
        </Button>
      </div>

      {/* Modal Component */}
      <Modal
        open={isModalVisible}
        onCancel={handleClose}
        footer={null}
        centered
        styles={{
          body: {
            padding: '2rem',
            textAlign: 'center',
            borderRadius: '8px',
          },
        }}
        className='rounded-lg'
      >
        <div className='flex flex-col items-center'>
          {/* Icon with Gradient Background */}
          <div className='flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-400 to-pink-500 rounded-full mb-4'>
            <FaTrashAlt className='text-white text-2xl' />
          </div>

          {/* Modal Title */}
          <h2 className='text-2xl font-bold text-gray-800 mb-2'>
            Confirm Account Deletion
          </h2>

          {/* Modal Description */}
          <p className='text-gray-600 mb-6 max-w-md'>
            By proceeding, your account and all related data will be permanently
            removed from our system. This includes any saved information and
            historical records.
          </p>

          {/* Action Buttons */}
          <div className='flex space-x-4'>
            <Button
              onClick={handleClose}
              className='px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100'
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              className='px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg'
            >
              Yes, Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AccountDelete;
