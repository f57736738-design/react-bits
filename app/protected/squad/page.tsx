'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import GlassSurface from '@/components/GlassSurface'
import SpotlightCard from '@/components/SpotlightCard'
import GradientText from '@/components/GradientText'

interface Player {
  id: string
  name: string
  position: string
  number: number
  created_at: string
}

export default function SquadPage() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    number: '',
  })

  const supabase = createClient()

  useEffect(() => {
    fetchPlayers()
  }, [])

  const fetchPlayers = async () => {
    const { data } = await supabase.from('players').select('*')
    setPlayers(data || [])
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const { error } = await supabase.from('players').insert({
      name: formData.name,
      position: formData.position,
      number: parseInt(formData.number),
      club_id: user.id,
    })

    if (!error) {
      setFormData({ name: '', position: '', number: '' })
      setShowForm(false)
      fetchPlayers()
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          <GradientText text="Squad Management" colors={['#3b82f6', '#8b5cf6']} />
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold"
        >
          {showForm ? 'Cancel' : 'Add Player'}
        </button>
      </div>

      {showForm && (
        <GlassSurface className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Player Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="John Doe"
                  required
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Position</label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                  required
                  className="w-full"
                >
                  <option value="">Select Position</option>
                  <option value="Forward">Forward</option>
                  <option value="Midfielder">Midfielder</option>
                  <option value="Defender">Defender</option>
                  <option value="Goalkeeper">Goalkeeper</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Jersey Number</label>
                <input
                  type="number"
                  value={formData.number}
                  onChange={(e) => setFormData(prev => ({ ...prev, number: e.target.value }))}
                  placeholder="10"
                  required
                  className="w-full"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold py-2">
              Add Player
            </button>
          </form>
        </GlassSurface>
      )}

      {loading ? (
        <p className="text-center text-muted">Loading players...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.length === 0 ? (
            <p className="text-center text-muted col-span-full">No players added yet</p>
          ) : (
            players.map((player) => (
              <SpotlightCard key={player.id}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{player.name}</h3>
                      <p className="text-muted text-sm">{player.position}</p>
                    </div>
                    <div className="text-3xl font-bold text-primary">{player.number}</div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <button className="flex-1 px-3 py-2 rounded-lg bg-border/30 hover:bg-border/50 text-sm font-medium">
                      Edit
                    </button>
                    <button className="flex-1 px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium">
                      Remove
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            ))
          )}
        </div>
      )}
    </div>
  )
}
