'use client'

import Link from 'next/link'
import Aurora from '@/components/Aurora'
import GlassSurface from '@/components/GlassSurface'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
      <Aurora />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <GlassSurface className="w-full max-w-md">
          <div className="p-8 sm:p-12 text-center">
            {/* Icon */}
            <div className="mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Message */}
            <h1 className="text-3xl font-bold mb-2">Account Created!</h1>
            <p className="text-muted mb-6">
              We've sent a confirmation email to your inbox. Please verify your email address to continue.
            </p>

            {/* Next Steps */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-8 text-left">
              <h2 className="font-semibold text-sm mb-3">Next Steps:</h2>
              <ol className="text-sm text-muted space-y-2">
                <li>1. Check your email for a confirmation link</li>
                <li>2. Click the link to verify your email</li>
                <li>3. Return here and sign in to your account</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link href="/auth/login" className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg text-center">
                Back to Sign In
              </Link>
              <Link href="/" className="block w-full bg-border/50 hover:bg-border text-white font-semibold py-2 px-4 rounded-lg text-center">
                Back to Home
              </Link>
            </div>
          </div>
        </GlassSurface>
      </div>
    </div>
  )
}
