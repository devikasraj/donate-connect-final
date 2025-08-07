'use client'

import { DonationRequest } from '@/lib/types'
import { User, MapPin, MessageCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface RequestCardProps {
  request: DonationRequest
  onAccept: () => void
  onReject: () => void
  onChat: () => void
}

export default function RequestCard({ request, onAccept, onReject, onChat }: RequestCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Request from {request.receiverName}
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
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <User className="h-4 w-4 mr-1" />
          <span>{request.receiverName}</span>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{request.receiverLocation}</span>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
          "{request.message}"
        </p>
      </div>
      {request.status === 'pending' && (
        <div className="flex space-x-2">
          <button
            onClick={onAccept}
            className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Accept
          </button>
          <button
            onClick={onReject}
            className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Reject
          </button>
        </div>
      )}
      {request.status === 'accepted' && (
        <button
          onClick={onChat}
          className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          Chat
        </button>
      )}
    </div>
  )
} 