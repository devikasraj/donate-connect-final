'use client'

import { useAuth } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import LoginForm from '@/components/auth/LoginForm'
import NavigationArrows from '@/components/layout/NavigationArrows'

export default function LoginPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      if (user.role === 'donor') router.push('/donor-dashboard')
      else router.push('/receiver-dashboard')
    }
  }, [user, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <LoginForm />
        
        {/* Navigation Arrows */}
        <div className="mt-8">
          <NavigationArrows
            onPrevious={() => router.push('/')}
            onNext={() => router.push('/signup')}
            showPrevious={true}
            showNext={true}
            previousLabel="Home"
            nextLabel="Sign Up"
          />
        </div>
      </div>
    </div>
  )
}