import { FilterFilled } from '@ant-design/icons';
import { Button, Input, Select } from 'antd';
import type { ColumnType } from 'antd/es/table';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import { DatePicker } from 'antd';

type DataIndex = keyof any;

interface GetColumnSearchPropsParams {
  dataIndex: DataIndex;
  setSearchText: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  style?: string;
  textClass?: string;
  resetRef?: React.RefObject<HTMLButtonElement>;
  filterType?: 'input' | 'dropdown' | 'date';
  dropdownOptions?: { label: string; value: string }[];
}

export const getColumnSearchProps = <T extends object>({
  dataIndex,
  setSearchText,
  style,
  textClass,
  filterType = 'input',
  dropdownOptions = [],
}: GetColumnSearchPropsParams): ColumnType<T> => ({
  filterDropdown: (props: FilterDropdownProps) => {
    const { setSelectedKeys, selectedKeys, confirm, clearFilters } = props;

    // filter Search Fucntionality
    const handleSearch = (
      confirm: () => void,
      dataIndex: DataIndex,
      value: string,
    ) => {
      confirm();

      setSearchText((prev) => {
        const updated : any = { ...prev };

          updated[dataIndex] = value;

        // Remove empty values
        Object.keys(updated).forEach((key) => {
          if (!updated[key]?.trim()) {
            delete updated[key];
          }
        });

        return updated;
      });
    };

    const handleReset = () => {
      clearFilters?.();
      confirm({ closeDropdown: true });
      setSearchText((prev) => {
        const updated = { ...prev };
        delete updated[dataIndex as string];
        return updated;
      });
    };

    return (
      <div style={{ padding: 8 }}>
        {filterType === 'input' && (
          <Input
            placeholder={`Search ${String(dataIndex)}`}
            value={selectedKeys[0]}
            onChange={(e) =>
              setSelectedKeys(e.target.value ? [e.target.value] : [])
            }
            onPressEnter={() =>
              handleSearch(confirm, dataIndex, selectedKeys[0] as string)
            }
            style={{ marginBottom: 8, display: 'block', borderRadius: '5px' }}
          />
        )}

        {filterType === 'dropdown' && (
          <Select
            placeholder={`Select ${String(dataIndex)}`}
            value={selectedKeys[0]}
            options={dropdownOptions}
            onChange={(value) =>
              setSelectedKeys(value ? [value] : [])
            }
            style={{ marginBottom: 8, width: '100%' }}
            allowClear
            showSearch
            filterOption={(input, option) =>
              (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
            }
          />
        )}

        {filterType === 'date' && (
          <DatePicker
            style={{ marginBottom: 8, width: '100%' }}
            format="YYYY-MM-DD"
            onChange={(date) => {
              if (!date) {
                setSelectedKeys([]);
                return;
              }
              const formatted = date.format('YYYY-MM-DD');
              setSelectedKeys([formatted]);
            }}
          />
        )}

        <div className="flex gap-2">
          <div className={`${style} hover:opacity-80 transition-all duration-300 inline-block rounded-full`}>
            <Button
              type="primary"
              size="small"
              style={{ width: 90, backgroundColor: 'transparent', border: 'none' }}
              onClick={() => {
                confirm({ closeDropdown: true });
                handleSearch(confirm, dataIndex, selectedKeys[0] as string);
              }}
            >
              Search
            </Button>
          </div>
          <Button size="small" style={{ width: 90, borderRadius: '50px' }} onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>
    );
  },

  filterIcon: (filtered: boolean) => (
    <FilterFilled
      className={`pr-1 mx-auto`}
      style={{ color: filtered ? textClass : undefined }}
    />
  ),
});