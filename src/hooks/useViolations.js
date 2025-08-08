import { useState } from 'react';
import { violationsData } from '../data/mockData';

export const useViolations = () => {
  const [violations] = useState(violationsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredViolations = violations.filter(violation => {
    const matchesSearch = violation.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterBy === 'All' || violation.status === filterBy;
    return matchesSearch && matchesFilter;
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredViolations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedViolations = filteredViolations.slice(startIndex, startIndex + itemsPerPage);

  return {
    paginatedViolations,
    searchTerm,
    setSearchTerm,
    filterBy,
    setFilterBy,
    currentPage,
    setCurrentPage,
    totalPages
  };
};
