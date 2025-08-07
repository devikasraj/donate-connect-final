"use client";

import { useState, useContext, createContext } from 'react';

# Donate&Connect

A platform connecting donors and receivers for item donations. Built with Next.js 14, Prisma, and PostgreSQL.

## Features

- **User Authentication**: Sign up/login as donor or receiver
- **Item Management**: Donors can upload and manage donation items
- **Request System**: Receivers can request items from donors
- **Chat System**: Communication between donors and receivers
- **Search & Filters**: Find items by category, condition, and location
- **Profile Management**: User profiles with password change and account deletion

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (compatible with Vercel Postgres, Supabase, etc.)
- **Authentication**: Custom auth with bcryptjs
- **File Upload**: Base64 storage (ready for cloud storage integration)

## Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Donate_connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   Edit `.env.local` and add your database URL:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/donate_connect"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Vercel Deployment

### Prerequisites
- Vercel account
- PostgreSQL database (Vercel Postgres, Supabase, PlanetScale, etc.)

### Deployment Steps

1. **Connect to Vercel**
   - Push your code to GitHub
   - Connect your repository to Vercel

2. **Set up Database**
   - Create a PostgreSQL database
   - Add the `DATABASE_URL` environment variable in Vercel

3. **Deploy**
   - Vercel will automatically detect Next.js and deploy
   - The build process includes Prisma generation

### Environment Variables for Vercel

Add these in your Vercel project settings:

```
DATABASE_URL=postgresql://username:password@host:port/database
```

### Recommended Database Options

- **Vercel Postgres**: Native integration with Vercel
- **Supabase**: Free tier available, great for development
- **PlanetScale**: MySQL-compatible, generous free tier
- **Railway**: Easy setup, good for small projects
- **Neon**: Serverless PostgreSQL

## File Upload

The current implementation uses base64 storage for compatibility with Vercel's serverless functions. For production, consider integrating:

- **Vercel Blob**: Native Vercel file storage
- **AWS S3**: Scalable cloud storage
- **Cloudinary**: Image optimization and storage
- **Supabase Storage**: If using Supabase

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── donor-dashboard/   # Donor dashboard
│   └── receiver-dashboard/ # Receiver dashboard
├── components/            # React components
├── lib/                   # Utilities and configurations
├── prisma/               # Database schema and migrations
└── public/               # Static assets
```

## API Routes

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Get current user
- `GET /api/items` - Get donation items
- `POST /api/items` - Create donation item
- `GET /api/requests` - Get donation requests
- `POST /api/requests` - Create donation request
- `PUT /api/requests/[id]` - Update request status
- `GET /api/chat/[id]` - Get chat messages
- `POST /api/chat` - Send chat message
- `POST /api/upload` - Upload file (base64)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support, please open an issue in the GitHub repository. 