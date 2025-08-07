'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DonationItem, DonationRequest, SearchFilters } from '@/lib/types'
import { Search, Filter, Package, Clock, CheckCircle, XCircle, Home, User } from 'lucide-react'
import toast from 'react-hot-toast'
import SearchBar from '@/components/receiver/SearchBar'
import ItemGrid from '@/components/receiver/ItemGrid'
import FilterModal from '@/components/receiver/FilterModal'
import RequestList from '@/components/receiver/RequestList'
import ChatModal from '@/components/chat/ChatModal'
import NavigationArrows from '@/components/layout/NavigationArrows'
import ProfileModal from '@/components/profile/ProfileModal'

export default function ReceiverDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [items, setItems] = useState<DonationItem[]>([])
  const [requests, setRequests] = useState<DonationRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<DonationRequest | null>(null)
  const [activeTab, setActiveTab] = useState<'browse' | 'requests'>('browse')
  const [showProfile, setShowProfile] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    category: '',
    condition: '',
    location: '',
  })

  // Redirect if not logged in or not a receiver
  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    if (user.role !== 'receiver') {
      router.push('/donor-dashboard')
      return
    }
  }, [user, router])

  // Fetch available items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch('/api/items?status=available')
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
  }, [])

  // Fetch receiver's requests
  useEffect(() => {
    if (!user || user.role !== 'receiver') return

    const fetchRequests = async () => {
      try {
        const response = await fetch(`/api/requests?receiverId=${user.id}`)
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
  }, [user])

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    setShowFilters(false)
  }

  const handleItemRequested = (newRequest: DonationRequest) => {
    setRequests(prev => [...prev, newRequest])
    toast.success('Request sent successfully!')
  }

  const handleHomeClick = () => {
    logout()
    router.push('/')
  }

  const openChat = (request: DonationRequest) => {
    setSelectedRequest(request)
    setShowChat(true)
  }

  const handleTabNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next' && activeTab === 'browse') {
      setActiveTab('requests')
    } else if (direction === 'prev' && activeTab === 'requests') {
      setActiveTab('browse')
    }
  }

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = !filters.category || item.category === filters.category
    const matchesCondition = !filters.condition || item.condition === filters.condition
    const matchesLocation = !filters.location || 
                          item.location.toLowerCase().includes(filters.location.toLowerCase())

    return matchesSearch && matchesCategory && matchesCondition && matchesLocation
  })

  if (!user || user.role !== 'receiver') {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const pendingRequests = requests.filter(r => r.status === 'pending')
  const acceptedRequests = requests.filter(r => r.status === 'accepted')
  const rejectedRequests = requests.filter(r => r.status === 'rejected')

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Receiver Dashboard</h1>
              <p className="text-gray-600 mt-2">Find items you need and manage your requests</p>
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
                <p className="text-sm font-medium text-gray-600">Available Items</p>
                <p className="text-2xl font-bold text-gray-900">{items.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                <p className="text-2xl font-bold text-gray-900">{pendingRequests.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accepted</p>
                <p className="text-2xl font-bold text-gray-900">{acceptedRequests.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <XCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">{rejectedRequests.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('browse')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'browse'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Browse Items ({filteredItems.length})
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Requests ({requests.length})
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
                    showNext={activeTab === 'browse'}
                    previousLabel="Browse Items"
                    nextLabel="My Requests"
                  />
                </div>

                {activeTab === 'browse' ? (
              <div>
                {/* Search and Filters */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <SearchBar onSearch={handleSearch} placeholder="Search for items..." />
                    </div>
                    <button
                      onClick={() => setShowFilters(true)}
                      className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
                    >
                      <Filter className="h-5 w-5 mr-2" />
                      Filters
                    </button>
                  </div>
                </div>

                {/* Browse Items Section */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Items</h2>
                  {filteredItems.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">
                        {searchTerm || Object.values(filters).some(f => f) 
                          ? 'No items match your search criteria.' 
                          : 'No items available at the moment.'}
                      </p>
                    </div>
                  ) : (
                    <ItemGrid 
                      items={filteredItems} 
                      onItemRequested={handleItemRequested}
                    />
                  )}
                </div>
              </div>
                            ) : (
                  <div>
                    {/* My Requests Section */}
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-4">My Requests</h2>
                      {requests.length === 0 ? (
                        <div className="text-center py-8">
                          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">No requests yet. Start by requesting items you need!</p>
                        </div>
                      ) : (
                        <RequestList 
                          requests={requests} 
                          onChat={openChat}
                        />
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showFilters && (
        <FilterModal
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClose={() => setShowFilters(false)}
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