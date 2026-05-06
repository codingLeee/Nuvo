'use client'

import Arrow from '@/public/assets/home/arrow.png'
import Image from 'next/image'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (pageNumber: number) => void
  className?: string
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}: PaginationProps) {
  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i)
      }
    } else {
      let startPage = Math.max(2, currentPage - 1)
      let endPage = Math.min(totalPages - 1, currentPage + 1)

      if (currentPage <= 3) {
        startPage = 2
        endPage = 4
      } else if (currentPage >= totalPages - 2) {
        startPage = totalPages - 3
        endPage = totalPages - 1
      }

      pageNumbers.push(1)
      if (startPage > 2) pageNumbers.push('...')
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i)
      }
      if (endPage < totalPages - 1) pageNumbers.push('...')
      pageNumbers.push(totalPages)
    }

    return pageNumbers
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className={`flex justify-center items-center space-x-2 ${className}`}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-lg transition-colors text-sm md:text-base cursor-pointer ${
          currentPage === 1
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
        }`}
      >
        <Image
          src={Arrow}
          alt=""
          width={16}
          height={16}
          className="rotate-180"
        />
      </button>

      <div className="flex items-center space-x-1 md:space-x-2">
        {pageNumbers.map((pageNumber, index) => (
          <button
            key={`${pageNumber}-${index}`}
            onClick={() => {
              if (typeof pageNumber === 'number') {
                onPageChange(pageNumber)
              }
            }}
            disabled={pageNumber === '...'}
            className={` cursor-pointer min-w-[32px] md:min-w-[40px] h-8 md:h-10 flex items-center justify-center rounded-lg transition-colors text-sm md:text-base ${
              pageNumber === currentPage
                ? 'bg-black text-white'
                : typeof pageNumber === 'number'
                  ? 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  : 'text-gray-400 cursor-default'
            }`}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={` cursor-pointer px-4 py-2 rounded-lg transition-colors text-sm md:text-base ${
          currentPage === totalPages
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
        }`}
      >
        <Image src={Arrow} alt="" width={16} height={16} />
      </button>
    </div>
  )
}
