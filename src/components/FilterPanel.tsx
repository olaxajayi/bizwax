'use client'

import { Search, SlidersHorizontal, X } from 'lucide-react'

const INDUSTRIES = ['All', 'Hospitality', 'Retail', 'Food & Beverage', 'Healthcare', 'Automotive', 'Beauty & Wellness']
const LOCATIONS = ['All', 'Toronto, ON', 'Vancouver, BC', 'Calgary, AB', 'Ottawa, ON', 'Edmonton, AB', 'Montreal, QC']
const STATUS_OPTIONS = [
  { value: 'all', label: 'ALL TARGETS', color: 'var(--muted-foreground)' },
  { value: 'green', label: 'SURGING', color: 'var(--accent-green)' },
  { value: 'yellow', label: 'STAGNANT', color: 'var(--accent-yellow)' },
  { value: 'red', label: 'DISTRESSED', color: 'var(--accent-red)' },
]

interface FilterPanelProps {
  filters: {
    search: string
    industry: string
    location: string
    status: string
  }
  onChange: (filters: FilterPanelProps['filters']) => void
  targetCount: number
}

export default function FilterPanel({ filters, onChange, targetCount }: FilterPanelProps) {
  const update = (key: string, value: string) => onChange({ ...filters, [key]: value })
  const clearAll = () => onChange({ search: '', industry: 'All', location: 'All', status: 'all' })

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between"
        style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={11} style={{ color: 'var(--muted-foreground)' }} />
          <span className="font-mono text-xs tracking-widest uppercase"
            style={{ color: 'var(--muted-foreground)', letterSpacing: '0.12em' }}>
            Target Filter
          </span>
        </div>
        <button onClick={clearAll}
          className="p-1 rounded-sm transition-colors hover:bg-zinc-800"
          title="Clear filters">
          <X size={10} style={{ color: 'var(--muted-foreground)' }} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col">

        {/* Search */}
        <div className="px-6 pt-6 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            SEARCH
          </p>
          <div className="relative">
            <Search size={10} className="absolute left-2.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--muted-foreground)' }} />
            <input
              type="text"
              placeholder="Company name..."
              value={filters.search}
              onChange={e => update('search', e.target.value)}
              className="w-full font-mono text-xs pl-7 pr-3 py-2 rounded-sm border bg-transparent outline-none"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--foreground)',
                backgroundColor: 'rgba(255,255,255,0.02)',
              }}
            />
          </div>
        </div>

        {/* Buyout Signal */}
        <div className="px-6 pt-6 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            BUYOUT SIGNAL
          </p>
          <div className="flex flex-col gap-1">
            {STATUS_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => update('status', opt.value)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-left transition-all"
                style={{
                  backgroundColor: filters.status === opt.value ? 'rgba(255,255,255,0.05)' : 'transparent',
                  borderLeft: filters.status === opt.value ? `2px solid ${opt.color}` : '2px solid transparent',
                }}>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: opt.color }} />
                <span className="font-mono text-xs" style={{
                  color: filters.status === opt.value ? opt.color : 'var(--muted-foreground)',
                  letterSpacing: '0.08em',
                }}>
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Industry */}
        <div className="px-6 pt-6 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            INDUSTRY
          </p>
          <select
            value={filters.industry}
            onChange={e => update('industry', e.target.value)}
            className="w-full font-mono text-xs px-2.5 py-2 rounded-sm border bg-transparent outline-none cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
              backgroundColor: 'rgba(255,255,255,0.02)',
            }}>
            {INDUSTRIES.map(i => (
              <option key={i} value={i} style={{ backgroundColor: '#0a0a0d' }}>{i}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="px-6 pt-6 pb-6">
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            LOCATION
          </p>
          <select
            value={filters.location}
            onChange={e => update('location', e.target.value)}
            className="w-full font-mono text-xs px-2.5 py-2 rounded-sm border bg-transparent outline-none cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
              backgroundColor: 'rgba(255,255,255,0.02)',
            }}>
            {LOCATIONS.map(l => (
              <option key={l} value={l} style={{ backgroundColor: '#0a0a0d' }}>{l}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t flex items-center justify-between"
        style={{ borderColor: 'var(--border)' }}>
        <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.08em' }}>
          TARGETS LOADED
        </span>
        <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent-green)' }}>
          {targetCount}
        </span>
      </div>

    </div>
  )
}