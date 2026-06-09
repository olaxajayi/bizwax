import { Activity, Bell, Settings, User } from 'lucide-react'

export default function TopNav() {
  const now = new Date()
  const timestamp = now.toLocaleString('en-CA', {
    timeZone: 'America/Toronto',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <header className="h-12 border-b flex items-center justify-between px-4 shrink-0"
      style={{ borderColor: 'var(--border)', backgroundColor: '#0a0a0d' }}>

      {/* Left: Brand */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Activity size={16} style={{ color: 'var(--accent-green)' }} />
          <span className="font-mono text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--foreground)' }}>
            BizWax
          </span>
        </div>
        <div className="w-px h-4" style={{ backgroundColor: 'var(--border)' }} />
        <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
          M&A INTELLIGENCE TERMINAL
        </span>
      </div>

      {/* Center: Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent-green)' }} />
          <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
            CACHE LIVE
          </span>
        </div>
        <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
          {timestamp}
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button className="p-1.5 rounded-sm transition-colors hover:bg-zinc-800">
          <Bell size={14} style={{ color: 'var(--muted-foreground)' }} />
        </button>
        <button className="p-1.5 rounded-sm transition-colors hover:bg-zinc-800">
          <Settings size={14} style={{ color: 'var(--muted-foreground)' }} />
        </button>
        <div className="w-px h-4" style={{ backgroundColor: 'var(--border)' }} />
        <div className="flex items-center gap-2 px-2 py-1 rounded-sm"
          style={{ backgroundColor: 'var(--border)' }}>
          <User size={12} style={{ color: 'var(--muted-foreground)' }} />
          <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
            AGENT_01
          </span>
        </div>
      </div>
    </header>
  )
}