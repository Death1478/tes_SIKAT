import React from 'react';
import ViolationFilters from './ViolationFilters';
import ViolationCard from './ViolationCard';
import Pagination from './Pagination';
import { useViolations } from '../../hooks/useViolations';

const ViolationList = () => {
  const {
    paginatedViolations,
    searchTerm,
    setSearchTerm,
    filterBy,
    setFilterBy,
    currentPage,
    setCurrentPage,
    totalPages
  } = useViolations();

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center mb-4">
        <div className="w-3 h-3 bg-red-500 rounded-sm mr-3"></div>
        <h2 className="text-xl font-semibold text-gray-800">
          Vehicle Violation To-Do List
        </h2>
      </div>

      <ViolationFilters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterBy={filterBy}
        setFilterBy={setFilterBy}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {paginatedViolations.map((violation) => (
          <ViolationCard key={violation.id} violation={violation} />
        ))}
      </div>

      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default ViolationList;
