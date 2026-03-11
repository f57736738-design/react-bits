'use client'

import Link from 'next/link'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="rounded-2xl border border-gray-800 bg-gray-900/80 backdrop-blur-xl p-8 sm:p-12 text-center">
          {/* Icon */}
          <div className="mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl font-bold mb-2 text-white">Account Created!</h1>
          <p className="text-gray-400 mb-6">
            We&apos;ve sent a confirmation email to your inbox. Please verify your email address to continue.
          </p>

          {/* Next Steps */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-8 text-left">
            <h2 className="font-semibold text-sm mb-3 text-white">Next Steps:</h2>
            <ol className="text-sm text-gray-400 space-y-2">
              <li>1. Check your email for a confirmation link</li>
              <li>2. Click the link to verify your email</li>
              <li>3. Return here and sign in to your account</li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link href="/auth/login" className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-all">
              Back to Sign In
            </Link>
            <Link href="/" className="block w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-all">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
