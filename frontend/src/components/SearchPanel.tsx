import { MusicSearchResult } from '../services/musicSearch'
import './SearchPanel.css'

interface SearchPanelProps {
  query: string
  results: MusicSearchResult[]
  isSearching: boolean
  onSearch: (q: string) => void
  onAdd: (track: MusicSearchResult, position: string) => void
  existingIds: string[]
}

function formatDuration(secs: number) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function SearchPanel({
  query, results, isSearching, onSearch, onAdd, existingIds
}: SearchPanelProps) {
  return (
    <div className="search-panel">
      <div className="search-header">
        <h2 className="search-title">Buscar música</h2>
        <p className="search-sub">Encuentra canciones reales y agrégalas a tu lista</p>

        <div className="search-input-wrap">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="search-input"
            type="text"
            value={query}
            onChange={e => onSearch(e.target.value)}
            placeholder="Buscar artista, canción, álbum..."
            autoFocus
          />
          {isSearching && <div className="search-spinner"/>}
        </div>
      </div>

      <div className="search-results">
        {!query && (
          <div className="search-hint">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3">
              <circle cx="9" cy="9" r="6"/>
              <polyline points="15,15 21,21"/>
            </svg>
            <p>Escribe para buscar canciones</p>
            <p className="hint-small">Resultados en tiempo real desde iTunes</p>
          </div>
        )}

        {query && !isSearching && results.length === 0 && (
          <div className="search-hint">
            <p>No se encontraron resultados para <strong>"{query}"</strong></p>
          </div>
        )}

        {results.map(track => {
          const inList = existingIds.includes(track.id)
          return (
            <div key={track.id} className={`result-item ${inList ? 'in-list' : ''}`}>
              <img
                src={track.coverUrl || ''}
                alt={track.album}
                className="result-cover"
                onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <div className="result-info">
                <span className="result-title">{track.title}</span>
                <span className="result-meta">
                  {track.artist} · {track.album} · {track.year}
                </span>
                {track.previewUrl && (
                  <span className="result-preview-tag">▶ Vista previa disponible</span>
                )}
              </div>
              <span className="result-duration">{formatDuration(track.durationSeconds)}</span>

              {inList ? (
                <span className="in-list-badge">En lista</span>
              ) : (
                <div className="result-actions">
                  <button
                    className="add-front-btn"
                    onClick={() => onAdd(track, 'front')}
                    title="Agregar al inicio"
                  >
                    Al inicio
                  </button>
                  <button
                    className="add-end-btn"
                    onClick={() => onAdd(track, 'end')}
                    title="Agregar al final"
                  >
                    Al final
                  </button>
                  <a
                    href={track.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spotify-open-btn"
                    title="Abrir en Spotify"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                    </svg>
                  </a>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
