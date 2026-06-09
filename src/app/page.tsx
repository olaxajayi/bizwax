'use client'

import { useEffect, useState, useMemo } from 'react'
import TopNav from '@/components/TopNav'
import FilterPanel from '@/components/FilterPanel'
import TargetMap from '@/components/TargetMap'
import TargetProfile from '@/components/TargetProfile'
import { supabase } from '@/lib/supabase'
import { Target } from '@/lib/types'
import { MapPin } from 'lucide-react'

const DEFAULT_FILTERS = {
  search: '',
  industry: 'All',
  location: 'All',
  status: 'all',
}

export default function Home() {
  const [targets, setTargets] = useState<Target[]>([])
  const [selectedTarget, setSelectedTarget] = useState<Target | null>(null)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTargets() {
      const { data, error } = await supabase.from('targets').select('*')
      if (!error && data) setTargets(data)
      setLoading(false)
    }
    fetchTargets()
  }, [])

  const filtered = useMemo(() => {
    return targets.filter(t => {
      if (filters.search && !t.company_name.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.industry !== 'All' && t.industry !== filters.industry) return false
      if (filters.location !== 'All' && t.location !== filters.location) return false
      if (filters.status !== 'all' && t.status_color !== filters.status) return false
      return true
    })
  }, [targets, filters])

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden">
      <TopNav />

      <div className="flex flex-1 overflow-hidden">

        {/* Left: Filter Column */}
        <aside className="w-80 shrink-0 border-r flex flex-col overflow-hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: '#0a0a0d' }}>
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            targetCount={filtered.length}
          />
        </aside>

        {/* Right: Workspace */}
        <main className="flex-1 flex flex-col overflow-hidden">

          {/* Workspace header */}
          <div className="px-6 py-3 border-b flex items-center justify-between"
            style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-3">
              <MapPin size={12} style={{ color: 'var(--muted-foreground)' }} />
              <span className="font-mono text-xs tracking-wider uppercase"
                style={{ color: 'var(--muted-foreground)' }}>
                Sourcing Map — Canada
              </span>
              {selectedTarget && (
                <>
                  <span style={{ color: 'var(--border)' }}>—</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--foreground)' }}>
                    {selectedTarget.company_name}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: 'DISTRESSED', color: 'var(--accent-red)' },
                { label: 'STAGNANT', color: 'var(--accent-yellow)' },
                { label: 'SURGING', color: 'var(--accent-green)' },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: color }} />
                  <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Map + Profile Panel */}
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 relative">
              {loading ? (
                <div className="absolute inset-0 flex items-center justify-center"
                  style={{ backgroundColor: '#0c0c0f' }}>
                  <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    LOADING TARGETS...
                  </span>
                </div>
              ) : (
                <TargetMap
                  targets={filtered}
                  selectedId={selectedTarget?.id ?? null}
                  onSelect={setSelectedTarget}
                />
              )}
            </div>

            {/* Profile slide-in */}
            {selectedTarget && (
              <TargetProfile
                target={selectedTarget}
                onClose={() => setSelectedTarget(null)}
              />
            )}
          </div>

        </main>
      </div>
    </div>
  )
}