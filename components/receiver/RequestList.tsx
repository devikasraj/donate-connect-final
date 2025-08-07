'use client'

import { DonationRequest } from '@/lib/types'
import { Calendar, MessageCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface RequestListProps {
  requests: DonationRequest[]
  onChat?: (request: DonationRequest) => void
}

export default function RequestList({ requests, onChat }: RequestListProps) {
  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Request for Item
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {formatDistanceToNow(new Date(request.createdAt), { addSuffix: true })}
              </p>
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              request.status === 'accepted' ? 'bg-green-100 text-green-800' :
              request.status === 'rejected' ? 'bg-red-100 text-red-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </span>
          </div>
          <div className="mb-4">
            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
              "{request.message}"
            </p>
          </div>
          {request.status === 'accepted' && (
            <button
              onClick={() => onChat?.(request)}
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat with Donor
            </button>
          )}
        </div>
      ))}
    </div>
  )
} 