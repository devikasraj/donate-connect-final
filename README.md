"use client";

import { useState, useContext, createContext } from 'react';

# Donate&Connect

A modern web platform connecting donors and receivers for item donations. Share what you have, find what you need.

## Features

### For Donors
- Upload photos of items you want to donate
- Specify location and item details
- Manage requests from receivers
- Accept or reject donation requests
- Chat with receivers after accepting requests

### For Receivers
- Browse available items with search and filters
- Filter by category, condition, and location
- Request items from donors
- Track request status
- Chat with donors after requests are accepted

### General Features
- User authentication with role-based access
- Real-time updates using Firebase
- Responsive design for all devices
- Image upload and storage
- Location-based matching
- Chat functionality for coordination

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **State Management**: React Context + Hooks
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd donate-connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Enable Storage
   - Get your Firebase configuration

4. **Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAtmWmKfimVP2dvyfMVZkykNq_yN1qdLEU
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=donate-connect.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=donate-connect
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=donate-connect.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=658304494119
   NEXT_PUBLIC_FIREBASE_APP_ID=G-M421WQ95CP
   ```

5. **Firestore Security Rules**
   Set up Firestore security rules to allow read/write access for authenticated users:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       match /items/{itemId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
       match /requests/{requestId} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

6. **Storage Rules**
   Set up Firebase Storage rules:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /items/{userId}/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

7. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

8. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
donate-connect/
├── app/                    # Next.js app directory
│   ├── donor-dashboard/    # Donor dashboard page
│   ├── receiver-dashboard/ # Receiver dashboard page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── chat/             # Chat functionality
│   ├── donor/            # Donor-specific components
│   ├── receiver/         # Receiver-specific components
│   └── layout/           # Layout components
├── lib/                  # Utility libraries
│   ├── auth.ts           # Authentication utilities
│   ├── firebase.ts       # Firebase configuration
│   └── types.ts          # TypeScript interfaces
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## Usage

### For Donors
1. Sign up as a donor
2. Add items you want to donate with photos and details
3. Manage incoming requests
4. Accept or reject requests
5. Chat with receivers to coordinate pickup

### For Receivers
1. Sign up as a receiver
2. Browse available items
3. Use search and filters to find what you need
4. Send requests to donors
5. Track your request status
6. Chat with donors after requests are accepted

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please open an issue on GitHub.

## Acknowledgments

- Built with Next.js and Firebase
- Icons from Lucide React
- Styling with Tailwind CSS 

- Built with Next.js and Firebase
- Icons from Lucide React
- Styling with Tailwind CSS 