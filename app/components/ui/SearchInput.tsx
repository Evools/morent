import { Search, SlidersHorizontal } from "lucide-react";
import React from "react";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onFilterClick?: () => void;
}

const SearchInput: React.FC<SearchInputProps> = ({
  onFilterClick,
  className,
  ...props
}) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <div className="absolute left-4 text-gray-400 pointer-events-none">
        <Search size={20} strokeWidth={2} />
      </div>

      <input
        type="text"
        className="w-full py-2.5 pl-12 pr-12 text-sm bg-white border border-gray-200 rounded-full 
                   text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-1 
                   focus:ring-blue-500 focus:border-blue-500 transition-all"
        placeholder="Search something here"
        {...props}
      />

      <button
        onClick={onFilterClick}
        type="button"
        className="absolute right-4 text-gray-500 hover:text-blue-600 transition-colors"
      >
        <SlidersHorizontal size={20} strokeWidth={2} />
      </button>
    </div>
  );
};

export default SearchInput;
