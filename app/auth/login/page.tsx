'use client'

import { useState } from 'react'
import Link from 'next/link'
import { login } from '../actions'
import Aurora from '@/components/Aurora'
import GlassSurface from '@/components/GlassSurface'
import ShinyText from '@/components/ShinyText'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('email', email)
    formData.append('password', password)

    const result = await login(formData)
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
      <Aurora />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <GlassSurface className="w-full max-w-md">
          <div className="p-8 sm:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                <ShinyText text="MatchPro" disabled={false} />
              </h1>
              <p className="text-muted text-sm">Sign in to your account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center">
              <div className="flex-1 h-px bg-border"></div>
              <span className="px-3 text-xs text-muted">OR</span>
              <div className="flex-1 h-px bg-border"></div>
            </div>

            {/* Footer */}
            <p className="text-center text-sm text-muted">
              Don't have an account?{' '}
              <Link href="/auth/sign-up" className="text-primary hover:text-blue-400 font-semibold">
                Sign up
              </Link>
            </p>
          </div>
        </GlassSurface>
      </div>
    </div>
  )
}
