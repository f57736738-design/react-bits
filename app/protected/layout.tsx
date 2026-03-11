'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { logout } from '@/app/auth/actions'
import Dock from '@/components/Dock'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = async () => {
    await logout()
  }

  const navItems = [
    { label: 'Dashboard', href: '/protected/dashboard', icon: '📊' },
    { label: 'Squad', href: '/protected/squad', icon: '👥' },
    { label: 'Matches', href: '/protected/matches', icon: '⚽' },
    { label: 'Goals', href: '/protected/goals', icon: '🎯' },
    { label: 'Sanctions', href: '/protected/sanctions', icon: '⚠️' },
    { label: 'Convocatorias', href: '/protected/convocatorias', icon: '📋' },
    { label: 'Settings', href: '/protected/settings', icon: '⚙️' },
  ]

  return (
    <div className="flex h-screen bg-black">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 border-r border-border overflow-hidden flex flex-col bg-black/50 backdrop-blur`}>
        <div className="p-4 border-b border-border">
          <h1 className="text-2xl font-bold">MatchPro</h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-border/30 transition-colors text-sm font-medium"
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="border-b border-border bg-black/50 backdrop-blur px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-border/30 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div className="text-sm text-muted">
            Welcome to MatchPro
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
