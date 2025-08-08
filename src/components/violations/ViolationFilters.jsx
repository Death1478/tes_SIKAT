import React from 'react';
import SearchInput from '../common/SearchInput';
import { Search, Filter } from 'lucide-react';

const ViolationFilters = ({ searchTerm, setSearchTerm, filterBy, setFilterBy }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <SearchInput
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by license plate..."
        icon={Search}
      />
      
      <div className="relative">
        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <select
          className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-32"
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
        >
          <option value="All">Filter by</option>
          <option value="Active">Active</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>
    </div>
  );
};

export default ViolationFilters;
