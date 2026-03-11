'use client'

import GlassSurface from '@/components/GlassSurface'
import GradientText from '@/components/GradientText'
import SpotlightCard from '@/components/SpotlightCard'

export default function MatchesPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          <GradientText text="Match Management" colors={['#3b82f6', '#ec4899']} />
        </h1>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold">
          Schedule Match
        </button>
      </div>

      <GlassSurface className="p-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Upcoming Matches</h2>
        <p className="text-muted mb-6">No matches scheduled yet. Create your first match to get started.</p>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold">
          Create Match
        </button>
      </GlassSurface>
    </div>
  )
}
