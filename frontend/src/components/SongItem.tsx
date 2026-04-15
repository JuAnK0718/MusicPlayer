import { useState } from 'react'
import { Song } from '../types'
import './SongItem.css'

interface SongItemProps {
  song: Song
  index: number
  isActive: boolean
  isFirst: boolean
  isLast: boolean
  onSelect: () => void
  onRemove: () => void
  onMoveForward: () => void
  onMoveBackward: () => void
}

function formatDuration(secs: number) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function SongItem({
  song, index, isActive, isFirst, isLast,
  onSelect, onRemove, onMoveForward, onMoveBackward
}: SongItemProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`song-item ${isActive ? 'active' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Cover / index */}
      <div className="song-cover-wrap" onClick={onSelect}>
        {song.coverUrl ? (
          <img src={song.coverUrl} alt={song.album} className="song-cover" />
        ) : (
          <div className="song-cover-placeholder">
            <span>{song.title[0]}</span>
          </div>
        )}
        {isActive && (
          <div className="playing-indicator">
            <span/><span/><span/>
          </div>
        )}
        {!isActive && hovered && (
          <div className="play-overlay">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,3 19,12 5,21"/>
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="song-info" onClick={onSelect}>
        <span className="song-title">{song.title}</span>
        <span className="song-artist">{song.artist}</span>
      </div>

      {/* Duration */}
      <span className="song-duration">{formatDuration(song.durationSeconds)}</span>

      {/* Actions (visible on hover) */}
      {hovered && (
        <div className="song-actions">
          <button
            className="action-btn"
            onClick={e => { e.stopPropagation(); onMoveBackward() }}
            disabled={isFirst}
            title="Mover arriba"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="18,15 12,9 6,15"/>
            </svg>
          </button>
          <button
            className="action-btn"
            onClick={e => { e.stopPropagation(); onMoveForward() }}
            disabled={isLast}
            title="Mover abajo"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="6,9 12,15 18,9"/>
            </svg>
          </button>
          <button
            className="action-btn remove-btn"
            onClick={e => { e.stopPropagation(); onRemove() }}
            title="Eliminar"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
