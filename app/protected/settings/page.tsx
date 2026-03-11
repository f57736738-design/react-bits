'use client'

import GlassSurface from '@/components/GlassSurface'
import GradientText from '@/components/GradientText'

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">
        <GradientText text="Settings" colors={['#3b82f6', '#8b5cf6']} />
      </h1>

      <div className="space-y-6">
        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">Account Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Team/Player Name</label>
              <input type="text" placeholder="Your name" className="w-full md:w-1/2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" placeholder="your@email.com" className="w-full md:w-1/2" />
            </div>
            <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold">
              Save Changes
            </button>
          </div>
        </GlassSurface>

        <GlassSurface className="p-6">
          <h2 className="text-xl font-bold mb-4">Preferences</h2>
          <div className="space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm">Receive email notifications</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm">Show statistics on profile</span>
            </label>
          </div>
        </GlassSurface>

        <GlassSurface className="p-6 border-red-500/20">
          <h2 className="text-xl font-bold mb-4 text-red-400">Danger Zone</h2>
          <button className="px-6 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg font-semibold">
            Delete Account
          </button>
        </GlassSurface>
      </div>
    </div>
  )
}
