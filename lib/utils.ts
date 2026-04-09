import { message, Upload, UploadFile } from 'antd'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const handleClickOnPageTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

export const beforeUpload = (imageList: UploadFile[], isMultiple?: boolean) => {
  if (!isMultiple && imageList.length >= 1) {
    message.warning(
      'You can only upload one image. Remove the current one to upload another.',
    )
    return Upload.LIST_IGNORE
  }
  return false
}


export const transformDynamicDataWithDays = (data: { days: number | string; details: string }[]) => {
  return data
    .filter(item => item.details.trim() !== "") 
    .map(item => `Day ${item.days} / ${item.details}`);
};

export const transformToDetailsArray = (data: { days?: number | string; details: string }[]) => {
  return data
    .filter(item => item.details.trim() !== "")
    .map(item => item.details);
};