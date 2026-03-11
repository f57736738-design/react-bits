'use client'

import GlassSurface from '@/components/GlassSurface'
import GradientText from '@/components/GradientText'
import SpotlightCard from '@/components/SpotlightCard'

export default function ConvocatoriasPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          <GradientText text="Team Call-Ups" colors={['#3b82f6', '#8b5cf6']} />
        </h1>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold">
          Create Convocatoria
        </button>
      </div>

      <GlassSurface className="p-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Team Call-Ups</h2>
        <p className="text-muted mb-6">No convocatorias created yet. Start by creating a new team call-up.</p>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold">
          New Call-Up
        </button>
      </GlassSurface>
    </div>
  )
}
