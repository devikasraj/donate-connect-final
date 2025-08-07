'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DonationItem, DonationRequest } from '@/lib/types'
import { Plus, Package, Users, MessageCircle, CheckCircle, XCircle, Clock, Home, User } from 'lucide-react'
import toast from 'react-hot-toast'
import AddItemModal from '@/components/donor/AddItemModal'
import ItemCard from '@/components/donor/ItemCard'
import RequestCard from '@/components/donor/RequestCard'
import ChatModal from '@/components/chat/ChatModal'
import NavigationArrows from '@/components/layout/NavigationArrows'
import ProfileModal from '@/components/profile/ProfileModal'

export default function DonorDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [items, setItems] = useState<DonationItem[]>([])
  const [requests, setRequests] = useState<DonationRequest[]>([])
  const [showAddItem, setShowAddItem] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<DonationRequest | null>(null)
  const [activeTab, setActiveTab] = useState<'items' | 'requests'>('items')
  const [loading, setLoading] = useState(true)
  const [showProfile, setShowProfile] = useState(false)

  // Redirect if not logged in or not a donor
  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    if (user.role !== 'donor') {
      router.push('/receiver-dashboard')
      return
    }
  }, [user, router])

  // Fetch donor's items
  useEffect(() => {
    if (!user || user.role !== 'donor') return

    const fetchItems = async () => {
      try {
        const response = await fetch(`/api/items?donorId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          setItems(data)
        }
      } catch (error) {
        console.error('Error fetching items:', error)
        toast.error('Failed to load items')
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [user])

  // Fetch requests for donor's items
  useEffect(() => {
    if (!user || items.length === 0) return

    const fetchRequests = async () => {
      try {
        const itemIds = items.map(item => item.id).join(',')
        const response = await fetch(`/api/requests?itemIds=${itemIds}`)
        if (response.ok) {
          const data = await response.json()
          setRequests(data)
        }
      } catch (error) {
        console.error('Error fetching requests:', error)
        toast.error('Failed to load requests')
      }
    }

    fetchRequests()
  }, [user, items])

  const handleRequestAction = async (requestId: number, action: 'accept' | 'reject') => {
    try {
      const response = await fetch(`/api/requests/${requestId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: action === 'accept' ? 'accepted' : 'rejected' })
      })

      if (response.ok) {
        toast.success(`Request ${action}ed successfully`)
        // Refresh requests
        const updatedRequests = requests.map(req => 
          req.id === requestId 
            ? { ...req, status: (action === 'accept' ? 'accepted' : 'rejected') as 'accepted' | 'rejected' }
            : req
        )
        setRequests(updatedRequests)
      } else {
        toast.error('Failed to update request')
      }
    } catch (error) {
      console.error('Error updating request:', error)
      toast.error('Failed to update request')
    }
  }

  const openChat = (request: DonationRequest) => {
    setSelectedRequest(request)
    setShowChat(true)
  }

  const handleItemAdded = (newItem: DonationItem) => {
    setItems(prev => [newItem, ...prev])
    setShowAddItem(false)
  }

  const handleHomeClick = () => {
    logout()
    router.push('/')
  }

  const handleTabNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next' && activeTab === 'items') {
      setActiveTab('requests')
    } else if (direction === 'prev' && activeTab === 'requests') {
      setActiveTab('items')
    }
  }

  if (!user || user.role !== 'donor') {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Donor Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage your donated items and requests</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleHomeClick}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center"
              >
                <Home className="h-5 w-5 mr-2" />
                Home
              </button>
              <button
                onClick={() => setShowProfile(true)}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
              >
                <User className="h-5 w-5 mr-2" />
                Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-primary-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-900">{items.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-secondary-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {requests.filter(r => r.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accepted</p>
                <p className="text-2xl font-bold text-gray-900">
                  {requests.filter(r => r.status === 'accepted').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Item Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddItem(true)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Item
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('items')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'items'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Items ({items.length})
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Requests ({requests.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Loading...</p>
              </div>
            ) : (
              <>
                {/* Navigation Arrows */}
                <div className="mb-6">
                  <NavigationArrows
                    onPrevious={() => handleTabNavigation('prev')}
                    onNext={() => handleTabNavigation('next')}
                    showPrevious={activeTab === 'requests'}
                    showNext={activeTab === 'items'}
                    previousLabel="My Items"
                    nextLabel="Requests"
                  />
                </div>

                {activeTab === 'items' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.length === 0 ? (
                  <div className="col-span-full text-center py-8">
                    <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No items yet</h3>
                    <p className="text-gray-600 mb-4">Start by adding your first donation item</p>
                    <button
                      onClick={() => setShowAddItem(true)}
                      className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Add Your First Item
                    </button>
                  </div>
                ) : (
                  items.map(item => (
                    <ItemCard key={item.id} item={item} />
                  ))
                )}
              </div>
                            ) : (
                  <div className="space-y-4">
                    {requests.length === 0 ? (
                      <div className="text-center py-8">
                        <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No requests yet</h3>
                        <p className="text-gray-600">When people request your items, they'll appear here</p>
                      </div>
                    ) : (
                      requests.map(request => (
                        <RequestCard
                          key={request.id}
                          request={request}
                          onAccept={() => handleRequestAction(request.id, 'accept')}
                          onReject={() => handleRequestAction(request.id, 'reject')}
                          onChat={() => openChat(request)}
                        />
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddItem && (
        <AddItemModal
          onClose={() => setShowAddItem(false)}
          onItemAdded={handleItemAdded}
        />
      )}

      {showChat && selectedRequest && (
        <ChatModal
          request={selectedRequest}
          onClose={() => {
            setShowChat(false)
            setSelectedRequest(null)
          }}
        />
      )}

      {showProfile && (
        <ProfileModal onClose={() => setShowProfile(false)} />
      )}
    </div>
  )
} 