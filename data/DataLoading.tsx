import { Spin } from 'antd';
interface DataLoadingProps {
  fullScreen?: boolean; // Optional prop
}

export default function DataLoading({ fullScreen = true }: DataLoadingProps) {
  return (
    <div
      className={`absolute inset-0 ${
        fullScreen ? 'w-screen h-screen' : ''
      } bg-white text-prime flex items-center justify-center z-50 shadow-inner`}
    >
      <Spin size='large' />
    </div>
  );
}
