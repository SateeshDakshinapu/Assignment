import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationMeta } from '../../types/api.types';

interface PaginationProps {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ pagination, onPageChange }) => {
  const { page, totalPages, total, limit } = pagination;
  if (totalPages <= 1) return null;

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) pages.push(i); }
    else {
      pages.push(1);
      if (page > 3) pages.push('...');
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const startItem = (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
      <p className="text-sm text-surface-500 dark:text-surface-400">
        Showing <span className="font-semibold text-surface-700 dark:text-surface-200">{startItem}</span> to{' '}
        <span className="font-semibold text-surface-700 dark:text-surface-200">{endItem}</span> of{' '}
        <span className="font-semibold text-surface-700 dark:text-surface-200">{total}</span> results
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1} className="rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed dark:text-surface-400 dark:hover:bg-surface-800">
          <ChevronLeft className="h-4 w-4" />
        </button>
        {getPageNumbers().map((pageNum, index) =>
          typeof pageNum === 'string' ? (
            <span key={`ellipsis-${index}`} className="px-2 text-surface-400">{pageNum}</span>
          ) : (
            <button key={pageNum} onClick={() => onPageChange(pageNum)} className={`min-w-[36px] rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${pageNum === page ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30' : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800'}`}>
              {pageNum}
            </button>
          )
        )}
        <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className="rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed dark:text-surface-400 dark:hover:bg-surface-800">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
