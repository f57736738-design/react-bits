'use client'

import GlassSurface from '@/components/GlassSurface'
import GradientText from '@/components/GradientText'
import SpotlightCard from '@/components/SpotlightCard'

export default function GoalsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">
        <GradientText text="Goals & Scorer Stats" colors={['#3b82f6', '#8b5cf6']} />
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">Top Scorers</h2>
          <p className="text-muted">No scoring data available yet.</p>
        </GlassSurface>

        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">Goal Events</h2>
          <p className="text-muted">No goals recorded yet.</p>
        </GlassSurface>
      </div>
    </div>
  )
}
