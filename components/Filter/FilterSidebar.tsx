'use client'
import { useState } from 'react';
import { Card, Checkbox, Slider, Typography, Divider, Button, Space } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const FilterSidebar = () => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);

  const onPriceChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setPriceRange(value as [number, number]);
    }
  };

  const categories = [
    {
      title: 'Activity Type',
      options: ['Day Trip', 'Water Sports', 'Adventure', 'Sightseeing'],
    },
    {
      title: 'Duration',
      options: ['Full Day', 'Half Day', 'Multi-day'],
    },
    {
      title: 'Star Rating',
      options: ['5 Star', '4 Star', '3 Star & below'],
    },
  ];

  return (
    <div className="w-full max-w-75 sticky top-4">
      <Card 
        className="shadow-sm border-gray-100 rounded-lg"
        title={
          <div className="flex justify-between items-center py-2">
            <Title level={5} className="m-0!">Filters</Title>
            <Button 
              type="link" 
              icon={<ReloadOutlined className="text-xs" />} 
              className="text-blue-600 hover:text-blue-700 p-0 h-auto"
            >
              Reset
            </Button>
          </div>
        }
      >
        <div className="mb-6">
          <Text strong className="block mb-4 text-gray-700">Price Range</Text>
          <Slider
            range
            min={0}
            max={50000}
            value={priceRange}
            onChange={onPriceChange}
            trackStyle={[{ backgroundColor: '#1677ff' }]}
            handleStyle={[{ borderColor: '#1677ff' }, { borderColor: '#1677ff' }]}
          />
          <div className="flex justify-between mt-2">
            <div className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs">
              {/* <span className="text-gray-400 mr-1">Min:</span> */}
              <span className="font-medium">{priceRange[0]} BDT</span>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs">
              {/* <span className="text-gray-400 mr-1">Max:</span> */}
              <span className="font-medium">{priceRange[1]} BDT</span>
            </div>
          </div>
        </div>

        {categories?.map((cat, index) => (
          <div key={cat.title}>
            <Divider className="my-4" />
            <div className="mb-4">
              <Text strong className="block mb-3 text-gray-700">{cat.title}</Text>
              <Checkbox.Group className="flex flex-col gap-3">
                {cat.options.map(option => (
                  <Checkbox 
                    key={option} 
                    value={option}
                    className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {option}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default FilterSidebar;