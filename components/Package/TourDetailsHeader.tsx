import { Tag } from 'antd';
import {
  EnvironmentOutlined,
  ClockCircleOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import TourImageSlider from './TourImageSlider';
import { TravelPackage } from '../dashboard/package/type';

interface TourDetailsProps {
  data: TravelPackage;
}

const TourDetailsHeader = ({ data }: TourDetailsProps) => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white flex flex-col lg:flex-row gap-8 p-2 rounded-lg">
        <div className="w-full lg:w-2/3">
          <TourImageSlider attachments={data?.attachments} />
        </div>

        <div className="w-full lg:w-1/3 flex flex-col justify-between py-2 px-3 sm:px-0">
          <div>
            <div className="flex items-center flex-wrap gap-2 mb-4">
              {
                data?.tags?.map((item) => <Tag color="blue" className="bg-blue-50 text-[#00026E]! border-none px-3 py-1 font-bold rounded-full m-0 uppercase text-[10px]">
                  {item}
                </Tag>)
              }
            </div>

            <p className="mb-4 text-[#00026E] font-black leading-tight text-xl">
              {data?.title}
            </p>

            <div>
              <div className="flex flex-col gap-1">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Location</p>
                <div className="flex items-center gap-2 text-gray-700">
                  <GlobalOutlined className="text-blue-500" />
                  <span className="text-sm font-medium">{data?.country}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 mt-5">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Place</p>
                <div className="flex items-center gap-2 text-gray-700">
                  <EnvironmentOutlined className="text-secondary" />
                  <span className="text-sm font-medium">{data?.places?.join(" , ")}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 mt-5">
                <p className="text-gray-400 text-[10px] uppercase font-bold">Duration</p>
                <div className="flex items-center gap-2 text-gray-700">
                  <ClockCircleOutlined className="text-blue-500" />
                  <span className="text-sm font-medium">{data?.duration}</span>
                </div>
              </div>

              {data?.requirements && data?.requirements?.length > 0 &&
                <div className='mt-5'>
                  <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Requirements</p>
                  <ul className='mt-2'>
                    {
                      data?.requirements?.map((item) => {
                        return (
                          <div className='flex items-center gap-2'>
                            <div className='w-1.5 h-1.5 bg-secondary rounded-full mt-1' />
                            <li className='text-sm font-medium text-gray-700'>{item}</li>
                          </div>
                        )
                      })
                    }
                  </ul>
                </div>}

              {!data?.requirements && data?.refundNote &&
                <div className='mt-5'>
                  <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Refund Note</p>
                  <p className='text-sm font-medium text-gray-700 mt-2'>{data?.refundNote}</p>
                </div>
              }
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-gray-200 mt-5 sm:mt-0">
            {data?.startPrice ?
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[12px] text-gray-500 uppercase block">Starting from</p>
                  <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-bold text-[#00026E]">
                      BDT {data?.startPrice.toLocaleString()}
                    </p>
                    <p className="text-[12px] text-gray-400">/person</p>
                  </div>
                </div>
              </div> :
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">
                  Starting from
                </span>

                <span className="text-lg font-semibold text-gray-900">
                  Price on request
                </span>

                <span className="text-xs text-blue-600 cursor-pointer">
                  Contact for price
                </span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetailsHeader;