import { useState } from 'react'
import { Song } from '../types'
import './AddSongModal.css'

interface AddSongModalProps {
  playlistSize: number
  onAdd: (song: Song, position: string) => void
  onClose: () => void
}

export default function AddSongModal({ playlistSize, onAdd, onClose }: AddSongModalProps) {
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [album, setAlbum] = useState('')
  const [duration, setDuration] = useState('')
  const [coverUrl, setCoverUrl] = useState('')
  const [genre, setGenre] = useState('')
  const [year, setYear] = useState(new Date().getFullYear().toString())
  const [positionType, setPositionType] = useState<'front' | 'end' | 'custom'>('end')
  const [positionIndex, setPositionIndex] = useState('1')
  const [error, setError] = useState('')

  const parseDuration = (val: string): number => {
    const parts = val.split(':')
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1])
    }
    return parseInt(val) || 0
  }

  const handleSubmit = () => {
    if (!title.trim() || !artist.trim()) {
      setError('El título y artista son obligatorios')
      return
    }
    setError('')

    const song: Song = {
      id: '',
      title: title.trim(),
      artist: artist.trim(),
      album: album.trim() || 'Álbum desconocido',
      durationSeconds: parseDuration(duration),
      coverUrl: coverUrl.trim(),
      genre: genre.trim(),
      year: parseInt(year) || new Date().getFullYear(),
    }

    let position: string
    if (positionType === 'front') position = 'front'
    else if (positionType === 'end') position = 'end'
    else position = positionIndex

    onAdd(song, position)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">Agregar canción</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label>Título *</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Nombre de la canción"
              />
            </div>
            <div className="form-group">
              <label>Artista *</label>
              <input
                type="text"
                value={artist}
                onChange={e => setArtist(e.target.value)}
                placeholder="Nombre del artista"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Álbum</label>
              <input
                type="text"
                value={album}
                onChange={e => setAlbum(e.target.value)}
                placeholder="Nombre del álbum"
              />
            </div>
            <div className="form-group">
              <label>Duración (mm:ss)</label>
              <input
                type="text"
                value={duration}
                onChange={e => setDuration(e.target.value)}
                placeholder="3:45"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Género</label>
              <input
                type="text"
                value={genre}
                onChange={e => setGenre(e.target.value)}
                placeholder="Pop, Rock, etc."
              />
            </div>
            <div className="form-group">
              <label>Año</label>
              <input
                type="number"
                value={year}
                onChange={e => setYear(e.target.value)}
                placeholder="2024"
              />
            </div>
          </div>

          <div className="form-group">
            <label>URL de portada</label>
            <input
              type="url"
              value={coverUrl}
              onChange={e => setCoverUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          {/* Position selector */}
          <div className="form-group">
            <label>Posición en la lista</label>
            <div className="position-selector">
              <button
                className={`pos-btn ${positionType === 'front' ? 'active' : ''}`}
                onClick={() => setPositionType('front')}
              >
                Al inicio
              </button>
              <button
                className={`pos-btn ${positionType === 'end' ? 'active' : ''}`}
                onClick={() => setPositionType('end')}
              >
                Al final
              </button>
              <button
                className={`pos-btn ${positionType === 'custom' ? 'active' : ''}`}
                onClick={() => setPositionType('custom')}
              >
                Posición
              </button>
            </div>

            {positionType === 'custom' && (
              <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="number"
                  min="1"
                  max={playlistSize + 1}
                  value={positionIndex}
                  onChange={e => setPositionIndex(e.target.value)}
                  style={{ width: '80px' }}
                />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  de {playlistSize + 1} posibles
                </span>
              </div>
            )}
          </div>

          {error && <p className="form-error">{error}</p>}
        </div>

        <div className="modal-footer">
          <button className="modal-cancel" onClick={onClose}>Cancelar</button>
          <button className="modal-submit" onClick={handleSubmit}>Agregar canción</button>
        </div>
      </div>
    </div>
  )
}
