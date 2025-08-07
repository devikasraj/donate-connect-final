export interface UserProfile {
  id: number;
  email: string;
  name: string;
  role: 'donor' | 'receiver';
  location: string;
  phone?: string;
  createdAt: Date;
}

export interface DonationItem {
  id: number;
  donorId: number;
  donor?: {
    id: number;
    name: string;
    location: string;
  };
  title: string;
  description: string;
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  images: string;
  location: string;
  status: 'available' | 'requested' | 'donated' | 'expired';
  createdAt: Date;
  updatedAt: Date;
}

export interface DonationRequest {
  id: number;
  itemId: number;
  donorId: number;
  receiverId: number;
  receiverName: string;
  receiverLocation: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: Date;
  updatedAt: Date;
  item?: DonationItem;
  receiver?: {
    id: number;
    name: string;
    location: string;
  };
}

export interface ChatMessage {
  id: number;
  requestId: number;
  senderId: number;
  message: string;
  timestamp: Date;
}

export interface ChatRoom {
  id: number;
  requestId: number;
  donorId: number;
  receiverId: number;
  lastMessage?: ChatMessage;
  lastActivity: Date;
}

export interface SearchFilters {
  category?: string;
  condition?: string;
  location?: string;
  maxDistance?: number;
  status?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const ITEM_CATEGORIES: Category[] = [
  { id: 'furniture', name: 'Furniture', icon: '🪑', description: 'Tables, chairs, sofas, beds, etc.' },
  { id: 'electronics', name: 'Electronics', icon: '📱', description: 'Phones, computers, appliances, etc.' },
  { id: 'clothing', name: 'Clothing', icon: '👕', description: 'Clothes, shoes, accessories, etc.' },
  { id: 'books', name: 'Books', icon: '📚', description: 'Books, magazines, educational materials, etc.' },
  { id: 'toys', name: 'Toys & Games', icon: '🧸', description: 'Toys, board games, sports equipment, etc.' },
  { id: 'kitchen', name: 'Kitchen & Dining', icon: '🍽️', description: 'Cookware, dishes, utensils, etc.' },
  { id: 'home', name: 'Home & Garden', icon: '🏠', description: 'Decor, plants, tools, etc.' },
  { id: 'health', name: 'Health & Beauty', icon: '💊', description: 'Medical supplies, beauty products, etc.' },
  { id: 'baby', name: 'Baby & Kids', icon: '👶', description: 'Baby items, children\'s products, etc.' },
  { id: 'other', name: 'Other', icon: '📦', description: 'Miscellaneous items' },
];

export const ITEM_CONDITIONS = [
  { value: 'new', label: 'New', description: 'Never used, in original packaging' },
  { value: 'like-new', label: 'Like New', description: 'Used very little, excellent condition' },
  { value: 'good', label: 'Good', description: 'Used but well-maintained' },
  { value: 'fair', label: 'Fair', description: 'Used with some wear but functional' },
  { value: 'poor', label: 'Poor', description: 'Heavily used but still usable' },
]; 