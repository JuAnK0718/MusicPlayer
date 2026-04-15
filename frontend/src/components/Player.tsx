import { Song } from '../types'
import './Player.css'

interface PlayerProps {
  currentSong: Song | null
  isPlaying: boolean
  isLooping: boolean
  hasNext: boolean
  hasPrevious: boolean
  currentTime: number
  duration: number
  onPlayPause: () => void
  onForward: () => void
  onBackward: () => void
  onSeek: (time: number) => void
  onLoopToggle: () => void
}

function formatTime(secs: number) {
  if (isNaN(secs) || !isFinite(secs)) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Player({
  currentSong, isPlaying, isLooping, hasNext, hasPrevious,
  currentTime, duration, onPlayPause, onForward, onBackward,
  onSeek, onLoopToggle
}: PlayerProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <footer className="player-bar">
      {/* Song info */}
      <div className="player-info">
        {currentSong ? (
          <>
            <div className="player-cover-wrap">
              {currentSong.coverUrl ? (
                <img src={currentSong.coverUrl} alt={currentSong.album} className="player-cover" />
              ) : (
                <div className="player-cover-placeholder">
                  <span>{currentSong.title[0]}</span>
                </div>
              )}
              {isPlaying && (
                <div className="player-playing-rings">
                  <div className="ring"/><div className="ring"/><div className="ring"/>
                </div>
              )}
            </div>
            <div className="player-meta">
              <span className="player-song-title">{currentSong.title}</span>
              <span className="player-song-artist">{currentSong.artist}</span>
            </div>
            {currentSong.spotifyId && (
              <a
                href={`https://open.spotify.com/search/${encodeURIComponent(currentSong.title + ' ' + currentSong.artist)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="spotify-btn"
                title="Abrir en Spotify"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
              </a>
            )}
          </>
        ) : (
          <div className="player-empty">
            <span>Selecciona una canción para reproducir</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="player-controls">
        <div className="control-buttons">
          <button
            className={`ctrl-btn loop-btn ${isLooping ? 'active' : ''}`}
            onClick={onLoopToggle}
            title="Repetir lista"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="17,1 21,5 17,9"/>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <polyline points="7,23 3,19 7,15"/>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
          </button>

          <button
            className="ctrl-btn"
            onClick={onBackward}
            disabled={!hasPrevious}
            title="Anterior"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="19,20 9,12 19,4"/>
              <rect x="5" y="4" width="2" height="16" rx="1"/>
            </svg>
          </button>

          <button
            className="ctrl-btn play-btn"
            onClick={onPlayPause}
            disabled={!currentSong}
            title={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1"/>
                <rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            )}
          </button>

          <button
            className="ctrl-btn"
            onClick={onForward}
            disabled={!hasNext}
            title="Siguiente"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,4 15,12 5,20"/>
              <rect x="17" y="4" width="2" height="16" rx="1"/>
            </svg>
          </button>

          <div className="ctrl-spacer"/>
        </div>

        {/* Progress bar */}
        <div className="progress-row">
          <span className="time-label">{formatTime(currentTime)}</span>
          <div
            className="progress-track"
            onClick={e => {
              if (!duration) return
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              onSeek(ratio * duration)
            }}
          >
            <div className="progress-fill" style={{ width: `${progress}%` }}/>
            <div className="progress-thumb" style={{ left: `${progress}%` }}/>
          </div>
          <span className="time-label">{formatTime(currentSong?.durationSeconds || duration)}</span>
        </div>
      </div>

      {/* Right side — extra info */}
      <div className="player-right">
        {currentSong?.previewUrl ? (
          <span className="preview-badge">Vista previa</span>
        ) : currentSong ? (
          <a
            href={`https://open.spotify.com/search/${encodeURIComponent((currentSong.title || '') + ' ' + (currentSong.artist || ''))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="open-spotify-link"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
            Escuchar completa
          </a>
        ) : null}
      </div>
    </footer>
  )
}
