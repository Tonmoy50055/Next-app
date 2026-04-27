import { Modal } from 'antd';
import { ReactNode } from 'react';

type ModalProps = {
  title?: string;
  isModalOpen: boolean;
  showModal: () => void;
  handleOk?: () => void;
  handleCancel?: () => void;
  ModalBody: ReactNode;
  footer?: boolean | ReactNode;
  width?: string;
  centered?: boolean;
};

export default function GlobalModal({
  showModal,
  isModalOpen = false,
  ModalBody,
  footer = false,
  title = '',
  centered = true,
}: ModalProps) {
  return (
    isModalOpen && (
      <Modal
        title={title}
        open={isModalOpen}
        onCancel={showModal}
        footer={footer}
        // width={width}
        className="!w-full xl:!w-[70%] 2xl:!w-[45%] !max-w-full p-2 md:p-0"
        maskClosable={false}
        centered={centered}
      >
        {ModalBody}
      </Modal>
    )
  );
}
