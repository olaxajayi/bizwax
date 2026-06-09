'use client'

import { useRef, useCallback } from 'react'
import Map, { Marker, NavigationControl } from 'react-map-gl/mapbox'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Target } from '@/lib/types'

const STATUS_COLORS: Record<string, string> = {
  green: '#16a34a',
  yellow: '#ca8a04',
  red: '#b91c1c',
}

interface TargetMapProps {
  targets: Target[]
  selectedId: string | null
  onSelect: (target: Target) => void
}

export default function TargetMap({ targets, selectedId, onSelect }: TargetMapProps) {
  const mapRef = useRef(null)

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      initialViewState={{
        longitude: -96,
        latitude: 56,
        zoom: 3.2,
      }}
      style={{ width: '100%', height: '100%' }}
      mapStyle="mapbox://styles/mapbox/dark-v11"
    >
      <NavigationControl position="bottom-right" showCompass={false} />

      {targets.map(target => {
        const isSelected = target.id === selectedId
        const color = STATUS_COLORS[target.status_color] ?? '#71717a'

        return (
          <Marker
            key={target.id}
            longitude={target.longitude}
            latitude={target.latitude}
            anchor="bottom"
            onClick={e => {
                e.originalEvent.stopPropagation()
                onSelect(target)
            }}
            >
            <div style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <svg
                width={isSelected ? 28 : 20}
                height={isSelected ? 36 : 26}
                viewBox="0 0 20 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ transition: 'all 0.15s ease', filter: isSelected ? `drop-shadow(0 0 6px ${color})` : 'none' }}
                >
                <path
                    d="M10 0C4.477 0 0 4.477 0 10c0 7 10 16 10 16s10-9 10-16C20 4.477 15.523 0 10 0z"
                    fill={color}
                    fillOpacity={isSelected ? 1 : 0.85}
                />
                <circle cx="10" cy="10" r="4" fill="rgba(0,0,0,0.35)" />
                </svg>
            </div>
            </Marker>
        )
      })}
    </Map>
  )
}