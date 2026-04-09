import { Modal } from 'antd'
import { ReactNode } from 'react'

type ModalProps = {
  title?: string
  isModalOpen: boolean
  showModal: () => void
  handleOk?: () => void
  handleCancel?: () => void
  ModalBody: ReactNode
  footer?: boolean
  centered?: boolean
  width?: string
}

export default function GlobalModal({
  showModal,
  isModalOpen = false,
  ModalBody,
  footer = false,
  title = '',
  width,
  centered = true
}: ModalProps) {
  return (
    isModalOpen && (
      <Modal
        title={title}
        open={isModalOpen}
        onCancel={showModal}
        footer={footer}
        width={width || 'auto'}
        centered={centered}
        className='w-full lg:max-w-[90%] xl:max-w-[80%] 2xl:max-w-[65%] bg-white rounded-xl shadow-2xl 2xl:ml-40'
      >
        {ModalBody}
      </Modal>
    )
  )
}
