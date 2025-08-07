'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth'
import { DonationItem } from '@/lib/types'
import { MapPin, Calendar, User, MessageCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'
import RequestModal from './RequestModal'

interface ItemGridProps {
  items: DonationItem[]
  onItemRequested?: (request: any) => void
}

export default function ItemGrid({ items, onItemRequested }: ItemGridProps) {
  const { user } = useAuth()
  const [selectedItem, setSelectedItem] = useState<DonationItem | null>(null)
  const [showRequestModal, setShowRequestModal] = useState(false)

  const handleRequest = (item: DonationItem) => {
    if (!user) {
      toast.error('Please log in to request items')
      return
    }
    if (user.role !== 'receiver') {
      toast.error('Only receivers can request items')
      return
    }
    setSelectedItem(item)
    setShowRequestModal(true)
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => {
          const imageList = item.images ? item.images.split(',') : []
          return (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Image */}
              <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                {imageList.length > 0 ? (
                  <img
                    src={imageList[0]}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">No image</span>
                  </div>
                )}
              </div>
              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {item.description}
                </p>
                {/* Item details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="h-4 w-4 mr-1" />
                    <span>{item.donor?.name || 'Donor'}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>
                {/* Condition badge */}
                <div className="mb-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    item.condition === 'new' ? 'bg-green-100 text-green-800' :
                    item.condition === 'like-new' ? 'bg-blue-100 text-blue-800' :
                    item.condition === 'good' ? 'bg-yellow-100 text-yellow-800' :
                    item.condition === 'fair' ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {item.condition.charAt(0).toUpperCase() + item.condition.slice(1)}
                  </span>
                </div>
                {/* Request button */}
                <button
                  onClick={() => handleRequest(item)}
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Request Item
                </button>
              </div>
            </div>
          )
        })}
      </div>
      {/* Request Modal */}
      {showRequestModal && selectedItem && (
        <RequestModal
          item={selectedItem}
          onClose={() => {
            setShowRequestModal(false)
            setSelectedItem(null)
          }}
          onRequestSent={onItemRequested}
        />
      )}
    </>
  )
} 