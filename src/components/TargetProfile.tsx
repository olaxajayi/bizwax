'use client'

import { useEffect, useState } from 'react'
import { X, MapPin, Star, TrendingUp, TrendingDown, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { supabase } from '@/lib/supabase'
import { Target, SentimentAnalysis, ReviewMetric } from '@/lib/types'

interface TargetProfileProps {
  target: Target
  onClose: () => void
}

const STATUS_CONFIG = {
  red: { label: 'DISTRESSED / RESCUE BUYOUT', color: 'var(--accent-red)', bg: 'rgba(185,28,28,0.08)' },
  yellow: { label: 'STAGNANT / ROLL-UP TARGET', color: 'var(--accent-yellow)', bg: 'rgba(202,138,4,0.08)' },
  green: { label: 'SURGING / PREMIUM BUYOUT', color: 'var(--accent-green)', bg: 'rgba(22,163,74,0.08)' },
}

function ScoreGauge({ score, color }: { score: number; color: string }) {
  const radius = 54
  const circumference = Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <svg width="140" height="80" viewBox="0 0 140 80">
        {/* Track */}
        <path
          d="M 14 74 A 56 56 0 0 1 126 74"
          fill="none"
          stroke="var(--border)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d="M 14 74 A 56 56 0 0 1 126 74"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        {/* Score text */}
        <text x="70" y="62" textAnchor="middle" fill={color}
          fontSize="22" fontFamily="monospace" fontWeight="600">
          {score}
        </text>
        <text x="70" y="76" textAnchor="middle" fill="var(--muted-foreground)"
          fontSize="8" fontFamily="monospace">
          / 100
        </text>
      </svg>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-sm border"
        style={{ backgroundColor: '#0a0a0d', borderColor: 'var(--border)' }}>
        <p className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
        <p className="font-mono text-xs font-semibold" style={{ color: 'var(--accent-green)' }}>
          {payload[0].value} reviews
        </p>
      </div>
    )
  }
  return null
}

export default function TargetProfile({ target, onClose }: TargetProfileProps) {
  const [sentiment, setSentiment] = useState<SentimentAnalysis | null>(null)
  const [metrics, setMetrics] = useState<ReviewMetric[]>([])
  const [loading, setLoading] = useState(true)

  const status = STATUS_CONFIG[target.status_color]

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [{ data: s }, { data: m }] = await Promise.all([
        supabase.from('sentiment_analysis').select('*').eq('target_id', target.id).single(),
        supabase.from('review_metrics').select('*').eq('target_id', target.id).order('month_year'),
      ])
      if (s) setSentiment(s)
      if (m) setMetrics(m)
      setLoading(false)
    }
    load()
  }, [target.id])

  const chartData = metrics.map(m => ({
    month: m.month_year.slice(5),
    reviews: m.new_reviews_count,
  }))

  return (
    <div
      className="h-full flex flex-col border-l overflow-hidden"
      style={{
        width: '420px',
        borderColor: 'var(--border)',
        backgroundColor: '#0a0a0d',
      }}
    >
      {/* Header */}
      <div className="px-5 py-3 border-b flex items-start justify-between gap-3"
        style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            TARGET PROFILE
          </span>
          <h2 className="font-semibold text-sm leading-tight" style={{ color: 'var(--foreground)' }}>
            {target.company_name}
          </h2>
          <div className="flex items-center gap-2 mt-0.5">
            <MapPin size={10} style={{ color: 'var(--muted-foreground)' }} />
            <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {target.location}
            </span>
            <span style={{ color: 'var(--border)' }}>·</span>
            <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {target.industry}
            </span>
          </div>
        </div>
        <button onClick={onClose}
          className="p-1.5 rounded-sm hover:bg-zinc-800 transition-colors shrink-0">
          <X size={12} style={{ color: 'var(--muted-foreground)' }} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">

        {/* Buyout Score */}
        <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            BUYOUT PROPENSITY SCORE
          </p>
          <div className="rounded-sm p-4 flex flex-col items-center gap-3"
            style={{ backgroundColor: status.bg, border: `1px solid ${status.color}22` }}>
            <ScoreGauge score={target.buyout_score} color={status.color} />
            <div className="text-center">
              <span className="font-mono text-xs font-semibold" style={{ color: status.color, letterSpacing: '0.08em' }}>
                {status.label}
              </span>
            </div>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="px-5 py-4 border-r" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
              GMB RATING
            </p>
            <div className="flex items-center gap-1.5">
              <Star size={12} style={{ color: 'var(--accent-yellow)' }} />
              <span className="font-mono text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
                {target.rating.toFixed(1)}
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>/5.0</span>
            </div>
          </div>
          <div className="px-5 py-4">
            <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
              SENTIMENT SCORE
            </p>
            <div className="flex items-center gap-1.5">
              <Activity size={12} style={{ color: status.color }} />
              <span className="font-mono text-lg font-semibold" style={{ color: status.color }}>
                {loading ? '—' : sentiment?.overall_score ?? '—'}
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>/100</span>
            </div>
          </div>
        </div>

        {/* Review Velocity Chart */}
        <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs mb-4" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            REVIEW VELOCITY — 6M
          </p>
          {loading ? (
            <div className="h-32 flex items-center justify-center">
              <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>LOADING...</span>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={chartData}>
                <XAxis dataKey="month" tick={{ fontFamily: 'monospace', fontSize: 10, fill: 'var(--muted-foreground)' }}
                  axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="reviews"
                  stroke={status.color}
                  strokeWidth={1.5}
                  dot={{ fill: status.color, r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Sentiment Signals */}
        {!loading && sentiment && (
          <div className="px-5 py-4">
            <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
              SENTIMENT PULSE
            </p>
            <div className="flex flex-col gap-4">
              {/* Bull signals */}
              {sentiment.bull_signals?.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <TrendingUp size={11} style={{ color: 'var(--accent-green)' }} />
                    <span className="font-mono text-xs" style={{ color: 'var(--accent-green)', letterSpacing: '0.08em' }}>
                      BULL SIGNALS
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {sentiment.bull_signals.map((s: string, i: number) => (
                      <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-sm"
                        style={{ backgroundColor: 'rgba(22,163,74,0.06)', borderLeft: '2px solid var(--accent-green)' }}>
                        <span className="font-mono text-xs leading-relaxed" style={{ color: 'var(--foreground)' }}>
                          {s}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Bear signals */}
              {sentiment.bear_signals?.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <TrendingDown size={11} style={{ color: 'var(--accent-red)' }} />
                    <span className="font-mono text-xs" style={{ color: 'var(--accent-red)', letterSpacing: '0.08em' }}>
                      BEAR SIGNALS
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {sentiment.bear_signals.map((s: string, i: number) => (
                      <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-sm"
                        style={{ backgroundColor: 'rgba(185,28,28,0.06)', borderLeft: '2px solid var(--accent-red)' }}>
                        <span className="font-mono text-xs leading-relaxed" style={{ color: 'var(--foreground)' }}>
                          {s}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}