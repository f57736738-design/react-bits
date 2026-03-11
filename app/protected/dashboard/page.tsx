import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import GlassSurface from '@/components/GlassSurface'
import SpotlightCard from '@/components/SpotlightCard'
import GradientText from '@/components/GradientText'
import CountUp from '@/components/CountUp'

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
  const { data: playersCount } = await supabase
    .from('players')
    .select('count', { count: 'exact' })
    .eq('club_id', userType === 'club' ? user.id : null)

  const { data: matchesCount } = await supabase
    .from('matches')
    .select('count', { count: 'exact' })
    .eq('home_club_id', userType === 'club' ? user.id : null)

  const { data: goalsCount } = await supabase
    .from('goal_events')
    .select('count', { count: 'exact' })

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <GlassSurface className="p-8">
        <h1 className="text-4xl font-bold mb-2">
          <GradientText 
            colors={['#3b82f6', '#8b5cf6']}
          >
            Welcome, {userName}!
          </GradientText>
        </h1>
        <p className="text-muted">
          {userType === 'club' 
            ? 'Manage your team, players, and matches efficiently.'
            : 'Track your performance and career progress.'}
        </p>
      </GlassSurface>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SpotlightCard>
          <div className="p-6">
            <p className="text-muted text-sm mb-2">Players</p>
            <div className="text-4xl font-bold">
              <CountUp from={0} to={playersCount?.[0]?.count || 0} duration={2} />
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="p-6">
            <p className="text-muted text-sm mb-2">Matches</p>
            <div className="text-4xl font-bold">
              <CountUp from={0} to={matchesCount?.[0]?.count || 0} duration={2} />
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="p-6">
            <p className="text-muted text-sm mb-2">Goals</p>
            <div className="text-4xl font-bold">
              <CountUp from={0} to={goalsCount?.[0]?.count || 0} duration={2} />
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="p-6">
            <p className="text-muted text-sm mb-2">Performance</p>
            <div className="text-4xl font-bold">A+</div>
          </div>
        </SpotlightCard>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a href="/protected/squad" className="block p-3 rounded-lg bg-border/20 hover:bg-border/40 transition-colors">
              <p className="font-medium">Add Player</p>
              <p className="text-sm text-muted">Add a new player to your squad</p>
            </a>
            <a href="/protected/matches" className="block p-3 rounded-lg bg-border/20 hover:bg-border/40 transition-colors">
              <p className="font-medium">Schedule Match</p>
              <p className="text-sm text-muted">Create a new match</p>
            </a>
            <a href="/protected/convocatorias" className="block p-3 rounded-lg bg-border/20 hover:bg-border/40 transition-colors">
              <p className="font-medium">Create Convocatoria</p>
              <p className="text-sm text-muted">Call up players for upcoming match</p>
            </a>
          </div>
        </GlassSurface>

        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">System Status</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">API Status</span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Database Status</span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Service Status</span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
          </div>
        </GlassSurface>
      </div>
    </div>
  )
}
