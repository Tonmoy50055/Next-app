import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Form, Upload } from 'antd';
import type { UploadFile, RcFile } from 'antd/es/upload/interface';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { FilePdfOutlined } from '@ant-design/icons';


interface FormFileUploadProps {
  label?: string;
  name: string;
  required?: boolean;
  className?: string;
  acceptTypes?: string;
  multiple?: boolean;
}

const isPdfFile = (file?: UploadFile) => {
  if (!file) return false;

  return (
    file.type === 'application/pdf' ||
    file.name?.toLowerCase().endsWith('.pdf') ||
    file.url?.toLowerCase().endsWith('.pdf')
  );
};


const FormFileUpload: React.FC<FormFileUploadProps> = ({
  label,
  name,
  required,
  className,
  acceptTypes = '.png,.jpg,.jpeg,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv',
  multiple = false,
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value = [], onChange } }) => {
        const valuesArray: (File | string)[] = multiple
          ? Array.isArray(value) ? value : []
          : value ? [value] : [];

        const fileList: UploadFile[] = valuesArray.map((item, index) => {
          if (typeof item === 'string') {
            return {
              uid: `url-${index}`,
              name: `Image ${index + 1}`,
              status: 'done',
              url: item,
            };
          }

          return {
            uid: `file-${index}-${item.name}`,
            name: item.name,
            status: 'done',
            originFileObj: item as RcFile,
          };
        });

        const handleChange = ({ fileList }: { fileList: UploadFile[] }) => {
          const mergedValues: (File | string)[] = [];

          fileList.forEach((file) => {
            // Existing image (URL)
            if (file.url) {
              mergedValues.push(file.url);
            }

            // New image
            if (file.originFileObj instanceof File) {
              mergedValues.push(file.originFileObj);
            }
          });

          onChange(multiple ? mergedValues : mergedValues[0] ?? null);
        };

        const uploadButton = (
          <button type="button" className="border-none bg-none">
            <PlusOutlined />
            <div className="mt-1 italic text-sm tracking-wide text-gray-600">
              Drag & drop files here or{' '}
              <span className="text-blue-600 font-semibold">Browse</span>
            </div>
          </button>
        );

        return (
          <Form.Item
            label={
              required ? (
                <>
                  {label} <span className="text-red-500">*</span>
                </>
              ) : (
                <span className="text-xs text-gray-800">{label}</span>
              )
            }
          >

            <Upload
              listType="picture-card"
              fileList={fileList}
              multiple={multiple}
              beforeUpload={() => false}
              onChange={handleChange}
              onRemove={(file) => {
                const updated = valuesArray.filter((item) => {
                  if (typeof item === 'string') {
                    return item !== file.url;
                  }
                  return item !== file.originFileObj;
                });

                onChange(multiple ? updated : null);
              }}
              accept={acceptTypes}
              itemRender={(originNode, file) => {
                if (isPdfFile(file)) {
                  return (
                    <div className="relative group flex flex-col items-center justify-center w-full h-full border rounded-md bg-gray-50 p-2">
                      <FilePdfOutlined className="text-3xl text-red-500" />
                      <span className="mt-1 text-xs truncate w-full text-center px-1">
                        {file.name || 'File'}
                      </span>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-md">
                        <button
                          type="button"
                          className="text-white transition-all duration-300 cursor-pointer border-none bg-transparent"
                          onClick={(e) => {
                            e.stopPropagation();

                            const updated = valuesArray.filter((item) => {
                              if (typeof item === 'string') {
                                return item !== file.url;
                              }
                              return item !== file.originFileObj;
                            });

                            onChange(multiple ? updated : null);
                          }}
                        >
                          <DeleteOutlined />
                        </button>
                      </div>
                    </div>
                  );
                }

                return originNode;
              }}
              showUploadList={{
                showPreviewIcon: false,
                showRemoveIcon: true,
              }}
              className={className}
            >
              {uploadButton}
            </Upload>
          </Form.Item>
        );
      }}
    />
  );
};

export default FormFileUpload;