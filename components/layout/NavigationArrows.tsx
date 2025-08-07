'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

interface NavigationArrowsProps {
  onPrevious?: () => void
  onNext?: () => void
  showPrevious?: boolean
  showNext?: boolean
  previousLabel?: string
  nextLabel?: string
  className?: string
}

export default function NavigationArrows({
  onPrevious,
  onNext,
  showPrevious = true,
  showNext = true,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className = ''
}: NavigationArrowsProps) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {showPrevious && onPrevious && (
        <button
          onClick={onPrevious}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          {previousLabel}
        </button>
      )}
      
      {!showPrevious && <div></div>}
      
      {showNext && onNext && (
        <button
          onClick={onNext}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          {nextLabel}
          <ChevronRight className="h-4 w-4 ml-2" />
        </button>
      )}
      
      {!showNext && <div></div>}
    </div>
  )
} 