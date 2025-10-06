import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
          currentPage === 1
            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
            : 'bg-custom-green text-white hover:bg-custom-green/80'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
        Previous
      </button>
      <span className="text-white font-semibold px-4">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
          currentPage === totalPages
            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
            : 'bg-custom-green text-white hover:bg-custom-green/80'
        }`}
      >
        Next
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;