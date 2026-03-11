import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user profile data
  let userName = 'User'
  let userType = 'player'
  
  // Try to fetch from clubs table first (if user is a club)
  const { data: clubData } = await supabase
    .from('clubs')
    .select('name')
    .eq('id', user.id)
    .single()

  if (clubData) {
    userName = clubData.name
    userType = 'club'
  } else {
    // Try to fetch from players table
    const { data: playerData } = await supabase
      .from('players')
      .select('name')
      .eq('id', user.id)
      .single()
    
    if (playerData) {
      userName = playerData.name
    }
  }

  // Fetch dashboard stats
  const { count: playersCount } = await supabase
    .from('players')
    .select('*', { count: 'exact', head: true })

  const { count: matchesCount } = await supabase
    .from('matches')
    .select('*', { count: 'exact', head: true })

  const { count: goalsCount } = await supabase
    .from('goal_events')
    .select('*', { count: 'exact', head: true })

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm p-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Welcome, {userName}!
        </h1>
        <p className="text-gray-400">
          {userType === 'club' 
            ? 'Manage your team, players, and matches efficiently.'
            : 'Track your performance and career progress.'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 hover:border-blue-500/50 transition-colors">
          <p className="text-gray-400 text-sm mb-2">Players</p>
          <div className="text-4xl font-bold text-white">{playersCount || 0}</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 hover:border-purple-500/50 transition-colors">
          <p className="text-gray-400 text-sm mb-2">Matches</p>
          <div className="text-4xl font-bold text-white">{matchesCount || 0}</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 hover:border-pink-500/50 transition-colors">
          <p className="text-gray-400 text-sm mb-2">Goals</p>
          <div className="text-4xl font-bold text-white">{goalsCount || 0}</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 hover:border-green-500/50 transition-colors">
          <p className="text-gray-400 text-sm mb-2">Performance</p>
          <div className="text-4xl font-bold text-green-400">A+</div>
        </div>
      </div>

      {/* Quick Actions & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/protected/squad" className="block p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors border border-gray-700 hover:border-blue-500/50">
              <p className="font-medium text-white">Add Player</p>
              <p className="text-sm text-gray-400">Add a new player to your squad</p>
            </Link>
            <Link href="/protected/matches" className="block p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors border border-gray-700 hover:border-purple-500/50">
              <p className="font-medium text-white">Schedule Match</p>
              <p className="text-sm text-gray-400">Create a new match</p>
            </Link>
            <Link href="/protected/convocatorias" className="block p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors border border-gray-700 hover:border-pink-500/50">
              <p className="font-medium text-white">Create Convocatoria</p>
              <p className="text-sm text-gray-400">Call up players for upcoming match</p>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-xl font-bold mb-4 text-white">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50">
              <span className="text-sm text-gray-300">API Status</span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm text-green-400">Online</span>
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50">
              <span className="text-sm text-gray-300">Database Status</span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm text-green-400">Online</span>
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50">
              <span className="text-sm text-gray-300">Service Status</span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm text-green-400">Online</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
