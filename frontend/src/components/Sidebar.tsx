import { Song } from '../types'
import { PanelView } from '../App'
import SongItem from './SongItem'
import './Sidebar.css'

interface SidebarProps {
  songs: Song[]
  currentSongId: string | null
  panel: PanelView
  onPanelChange: (p: PanelView) => void
  onSelect: (id: string) => void
  onRemove: (id: string) => void
  onMoveForward: (id: string) => void
  onMoveBackward: (id: string) => void
  onClear: () => void
  onLoadDemo: () => void
  isLoading: boolean
  onShowAdd: () => void
}

export default function Sidebar({
  songs, currentSongId, panel, onPanelChange,
  onSelect, onRemove, onMoveForward, onMoveBackward,
  onClear, onLoadDemo, isLoading, onShowAdd
}: SidebarProps) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="14" fill="rgba(124,106,245,0.2)"/>
          <circle cx="14" cy="14" r="7" fill="#7c6af5"/>
          <circle cx="14" cy="14" r="2.5" fill="#0a0a0f"/>
        </svg>
        <span className="sidebar-brand">SoundList</span>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <button
          className={`nav-btn ${panel === 'playlist' ? 'active' : ''}`}
          onClick={() => onPanelChange('playlist')}
          title="Mi Lista"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="15" y2="18"/>
          </svg>
          Mi Lista
        </button>
        <button
          className={`nav-btn ${panel === 'search' ? 'active' : ''}`}
          onClick={() => onPanelChange('search')}
          title="Buscar"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          Buscar
        </button>
        <button
          className="nav-btn add-btn"
          onClick={onShowAdd}
          title="Agregar canción"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Agregar
        </button>
      </nav>

      {/* Playlist */}
      <div className="sidebar-playlist">
        <div className="playlist-header">
          <span className="playlist-title">
            Cola de reproducción
          </span>
          <span className="playlist-count">{songs.length}</span>
        </div>

        {songs.length === 0 ? (
          <div className="playlist-empty">
            <p>Tu lista está vacía</p>
            <button className="demo-btn" onClick={onLoadDemo}>
              Cargar demo
            </button>
          </div>
        ) : (
          <div className="playlist-list">
            {songs.map((song, index) => (
              <SongItem
                key={song.id}
                song={song}
                index={index}
                isActive={song.id === currentSongId}
                isFirst={index === 0}
                isLast={index === songs.length - 1}
                onSelect={() => onSelect(song.id)}
                onRemove={() => onRemove(song.id)}
                onMoveForward={() => onMoveForward(song.id)}
                onMoveBackward={() => onMoveBackward(song.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer actions */}
      {songs.length > 0 && (
        <div className="sidebar-footer">
          <button className="clear-btn" onClick={onClear}>
            Limpiar lista
          </button>
        </div>
      )}
    </aside>
  )
}
