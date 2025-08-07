'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '@/lib/auth'
import { DonationItem } from '@/lib/types'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'

interface RequestFormData {
  message: string
}

interface RequestModalProps {
  item: DonationItem
  onClose: () => void
  onRequestSent?: (request: any) => void
}

export default function RequestModal({ item, onClose, onRequestSent }: RequestModalProps) {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RequestFormData>()

  const onSubmit = async (data: RequestFormData) => {
    if (!user) {
      toast.error('Please log in to request items')
      return
    }
    setIsLoading(true)
    try {
      const requestData = {
        itemId: item.id,
        donorId: item.donorId,
        receiverId: user.id,
        receiverName: user.name,
        receiverLocation: user.location,
        message: data.message,
        status: 'pending',
      }
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
      })
      if (res.ok) {
        const createdRequest = await res.json()
        toast.success('Request sent successfully!')
        reset()
        onClose()
        if (onRequestSent) {
          onRequestSent(createdRequest)
        }
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to send request')
      }
    } catch (error) {
      toast.error('Failed to send request. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Request Item</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="mb-6">
          <h3 className="font-medium text-gray-900 mb-2">{item.title}</h3>
          <p className="text-sm text-gray-600">{item.description}</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message to Donor *
            </label>
            <textarea
              {...register('message', {
                required: 'Message is required',
                minLength: {
                  value: 10,
                  message: 'Message must be at least 10 characters',
                },
              })}
              id="message"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="Tell the donor why you need this item and how you plan to use it..."
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
            )}
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
} 