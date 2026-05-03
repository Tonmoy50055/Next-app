import { truncateText } from "@/utils/utils";

export type TSearchText = Record<string, string>;

interface FilterChipsProps {
    searchText: TSearchText;
    setSearchText: React.Dispatch<React.SetStateAction<TSearchText>>;
    setTableKey: React.Dispatch<React.SetStateAction<number>>;
}

const FilterChips = ({ searchText, setSearchText, setTableKey }: FilterChipsProps) => {

    const removeFilter = (key: string) => {
        setSearchText((prev) => {
            const updated = { ...prev };
            delete updated[key];
            return updated;
        });
        setTableKey((prev) => prev + 1);
    };

    const clearAllFilters = () => {
        setSearchText({});
        setTableKey((prev) => prev + 1);
    };

    return (
        <div className="w-full flex items-center gap-3 flex-wrap mt-5 px-6 transition-all duration-300 ease-out">
            <ul className="flex flex-wrap gap-2">
                {Object.entries(searchText)?.map(([key, value]) => (
                    <li
                        key={key}
                        className="flex items-center gap-2 rounded-full border border-blue-300 bg-blue-50
             px-3 py-1 text-xs text-blue-500 font-medium shadow-sm
             animate-fade"
                    >
                        <span>{truncateText(value)}</span>
                        <button
                            type="button"
                            onClick={() => removeFilter(key)}
                            className="ml-1 rounded-full text-blue-500 hover:text-red-500 focus:outline-none"
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>
            <div onClick={clearAllFilters} className="flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs text-red-500 font-medium shadow-sm cursor-pointer">
                Clear all
            </div>
        </div>
    )
}

export default FilterChips