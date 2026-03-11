import Link from 'next/link'
import Aurora from '@/components/Aurora'
import GlassSurface from '@/components/GlassSurface'
import ShinyText from '@/components/ShinyText'
import GradientText from '@/components/GradientText'
import SpotlightCard from '@/components/SpotlightCard'

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Aurora />
      </div>
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-4 sm:p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold">
          <ShinyText text="MatchPro" disabled={false} />
        </h2>
        <div className="flex gap-4">
          <Link href="/auth/login" className="px-6 py-2 rounded-lg border border-border hover:bg-border/50 transition-colors">
            Sign In
          </Link>
          <Link href="/auth/sign-up" className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-colors font-semibold">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-32">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            <GradientText 
              colors={['#3b82f6', '#8b5cf6', '#ec4899']}
            >
              Professional Sports Management
            </GradientText>
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-3xl mx-auto mb-8">
            Manage your team, track player performance, and organize matches with crystal-clear insights. 
            Built for modern sports organizations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up" className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold text-lg">
              Start Free Trial
            </Link>
            <Link href="#features" className="px-8 py-4 rounded-lg border border-border hover:bg-border/50 text-white font-semibold text-lg">
              Learn More
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="mt-32">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            Powerful Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Squad Management',
                description: 'Organize and track your complete team roster with detailed player profiles.',
                icon: '👥',
              },
              {
                title: 'Match Tracking',
                description: 'Schedule matches, track goals, and manage game statistics in real-time.',
                icon: '⚽',
              },
              {
                title: 'Player Performance',
                description: 'Monitor individual player stats, goals, and performance metrics.',
                icon: '📊',
              },
              {
                title: 'Sanctions System',
                description: 'Track disciplinary actions and maintain team compliance.',
                icon: '🏆',
              },
              {
                title: 'Convocatorias',
                description: 'Manage team call-ups and player availability for upcoming matches.',
                icon: '📋',
              },
              {
                title: 'Real-time Updates',
                description: 'Keep your team synchronized with live updates and notifications.',
                icon: '🔔',
              },
            ].map((feature, index) => (
              <SpotlightCard key={index} className="group">
                <div className="p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted text-sm">{feature.description}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32">
          <GlassSurface className="p-12 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your Team?
            </h2>
            <p className="text-muted text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of sports organizations using MatchPro to manage their teams more efficiently.
            </p>
            <Link href="/auth/sign-up" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold text-lg">
              Create Your Account Now
            </Link>
          </GlassSurface>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">MatchPro</h3>
              <p className="text-muted text-sm">Professional sports management platform.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted">
            <p>&copy; 2026 MatchPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
