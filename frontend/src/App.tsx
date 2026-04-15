import { useState, useEffect, useRef, useCallback } from 'react'
import { Song, PlaylistState } from './types'
import { playlistApi } from './services/api'
import { searchMusic, MusicSearchResult, DEMO_SONGS } from './services/musicSearch'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import SearchPanel from './components/SearchPanel'
import AddSongModal from './components/AddSongModal'
import Toast from './components/Toast'
import './App.css'

export type ToastType = { id: number; message: string; type: 'success' | 'error' | 'info' }
export type PanelView = 'playlist' | 'search' | 'add'

export default function App() {
  const [state, setState] = useState<PlaylistState>({
    songs: [],
    currentSongId: null,
    size: 0,
    isLooping: false,
    hasNext: false,
    hasPrevious: false,
  })
  const [panel, setPanel] = useState<PanelView>('playlist')
  const [toasts, setToasts] = useState<ToastType[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<MusicSearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [audioRef] = useState(() => new Audio())
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const searchTimeout = useRef<ReturnType<typeof setTimeout>>()

  const toast = useCallback((message: string, type: ToastType['type'] = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, message, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500)
  }, [])

  const refresh = useCallback(async () => {
    try {
      const data = await playlistApi.getState()
      setState(data)
    } catch {
      toast('Error conectando al servidor', 'error')
    }
  }, [toast])

  useEffect(() => {
    refresh()
  }, [refresh])

  // Audio events
  useEffect(() => {
    const a = audioRef
    const onTime = () => setCurrentTime(a.currentTime)
    const onDuration = () => setDuration(a.duration)
    const onEnd = async () => {
      setIsPlaying(false)
      setCurrentTime(0)
      const res = await playlistApi.goForward()
      if (res.success && res.song?.previewUrl) {
        a.src = res.song.previewUrl
        a.play()
        setIsPlaying(true)
      }
      refresh()
    }
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onDuration)
    a.addEventListener('ended', onEnd)
    return () => {
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onDuration)
      a.removeEventListener('ended', onEnd)
    }
  }, [audioRef, refresh])

  const playSong = useCallback((song: Song) => {
    if (song.previewUrl) {
      audioRef.src = song.previewUrl
      audioRef.play()
      setIsPlaying(true)
    } else {
      setIsPlaying(false)
    }
  }, [audioRef])

  const handleSelectSong = async (songId: string) => {
    const res = await playlistApi.setCurrentSong(songId)
    if (res.success && res.currentSong) {
      playSong(res.currentSong)
      await refresh()
    }
  }

  const handleForward = async () => {
    const res = await playlistApi.goForward()
    if (res.success && res.song) {
      playSong(res.song)
      await refresh()
    } else {
      toast('No hay siguiente canción', 'info')
    }
  }

  const handleBackward = async () => {
    const res = await playlistApi.goBackward()
    if (res.success && res.song) {
      playSong(res.song)
      await refresh()
    } else {
      toast('No hay canción anterior', 'info')
    }
  }

  const handlePlayPause = () => {
    if (!state.currentSongId) return
    if (isPlaying) {
      audioRef.pause()
      setIsPlaying(false)
    } else {
      if (audioRef.src) {
        audioRef.play()
        setIsPlaying(true)
      } else {
        const current = state.songs.find(s => s.id === state.currentSongId)
        if (current?.previewUrl) {
          playSong(current)
        }
      }
    }
  }

  const handleRemove = async (songId: string) => {
    setIsLoading(true)
    await playlistApi.removeSong(songId)
    if (state.currentSongId === songId) {
      audioRef.pause()
      setIsPlaying(false)
    }
    await refresh()
    toast('Canción eliminada')
    setIsLoading(false)
  }

  const handleMoveForward = async (songId: string) => {
    const res = await playlistApi.moveSongForward(songId)
    if (res.success) await refresh()
    else toast('No se puede adelantar más', 'info')
  }

  const handleMoveBackward = async (songId: string) => {
    const res = await playlistApi.moveSongBackward(songId)
    if (res.success) await refresh()
    else toast('No se puede retroceder más', 'info')
  }

  const handleAddSong = async (song: Song, position: string) => {
    setIsLoading(true)
    const res = await playlistApi.addSong(song, position)
    if (res.success) {
      await refresh()
      toast('¡Canción agregada!')
    } else {
      toast('Error al agregar', 'error')
    }
    setIsLoading(false)
  }

  const handleAddFromSearch = async (track: MusicSearchResult, position: string = 'end') => {
    const song: Song = {
      id: track.id,
      title: track.title,
      artist: track.artist,
      album: track.album,
      durationSeconds: track.durationSeconds,
      coverUrl: track.coverUrl,
      previewUrl: track.previewUrl || undefined,
      genre: track.genre,
      year: track.year,
    }
    await handleAddSong(song, position)
  }

  const handleSearch = (q: string) => {
    setSearchQuery(q)
    clearTimeout(searchTimeout.current)
    if (!q.trim()) { setSearchResults([]); return }
    setIsSearching(true)
    searchTimeout.current = setTimeout(async () => {
      const results = await searchMusic(q)
      setSearchResults(results)
      setIsSearching(false)
    }, 400)
  }

  const handleClear = async () => {
    await playlistApi.clearPlaylist()
    audioRef.pause()
    setIsPlaying(false)
    await refresh()
    toast('Lista limpiada')
  }

  const handleLoop = async (val: boolean) => {
    await playlistApi.setLooping(val)
    await refresh()
    toast(val ? 'Repetición activada' : 'Repetición desactivada', 'info')
  }

  const handleSeek = (time: number) => {
    audioRef.currentTime = time
    setCurrentTime(time)
  }

  const loadDemoSongs = async () => {
    for (const s of DEMO_SONGS) {
      await handleAddFromSearch(s)
    }
    toast('¡Canciones de demo cargadas!', 'success')
  }

  const currentSong = state.songs.find(s => s.id === state.currentSongId) || null

  return (
    <div className="app-shell">
      <div className="app-main">
        <Sidebar
          songs={state.songs}
          currentSongId={state.currentSongId}
          panel={panel}
          onPanelChange={setPanel}
          onSelect={handleSelectSong}
          onRemove={handleRemove}
          onMoveForward={handleMoveForward}
          onMoveBackward={handleMoveBackward}
          onClear={handleClear}
          onLoadDemo={loadDemoSongs}
          isLoading={isLoading}
          onShowAdd={() => setShowAddModal(true)}
        />

        <main className="main-content">
          {panel === 'search' && (
            <SearchPanel
              query={searchQuery}
              results={searchResults}
              isSearching={isSearching}
              onSearch={handleSearch}
              onAdd={handleAddFromSearch}
              existingIds={state.songs.map(s => s.id)}
            />
          )}
          {panel === 'playlist' && (
            <div className="welcome-view">
              <div className="welcome-content">
                <div className="welcome-logo">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="rgba(124,106,245,0.15)"/>
                    <circle cx="32" cy="32" r="20" fill="rgba(124,106,245,0.25)"/>
                    <circle cx="32" cy="32" r="8" fill="#7c6af5"/>
                    <circle cx="32" cy="16" r="3" fill="#9d8fff" opacity="0.8"/>
                    <circle cx="46" cy="24" r="2.5" fill="#9d8fff" opacity="0.6"/>
                    <circle cx="50" cy="38" r="2" fill="#9d8fff" opacity="0.4"/>
                  </svg>
                </div>
                <h1 className="welcome-title">SoundList</h1>
                <p className="welcome-sub">Tu reproductor con lista doble enlazada</p>
                <div className="welcome-actions">
                  <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                    Agregar canción
                  </button>
                  <button className="btn-secondary" onClick={() => setPanel('search')}>
                    Buscar música
                  </button>
                  {state.songs.length === 0 && (
                    <button className="btn-ghost" onClick={loadDemoSongs}>
                      Cargar canciones de demo
                    </button>
                  )}
                </div>
                {state.songs.length > 0 && (
                  <p className="welcome-count">
                    {state.songs.length} canción{state.songs.length !== 1 ? 'es' : ''} en la lista
                  </p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        isLooping={state.isLooping}
        hasNext={state.hasNext}
        hasPrevious={state.hasPrevious}
        currentTime={currentTime}
        duration={duration}
        onPlayPause={handlePlayPause}
        onForward={handleForward}
        onBackward={handleBackward}
        onSeek={handleSeek}
        onLoopToggle={() => handleLoop(!state.isLooping)}
      />

      {showAddModal && (
        <AddSongModal
          playlistSize={state.songs.length}
          onAdd={handleAddSong}
          onClose={() => setShowAddModal(false)}
        />
      )}

      <div className="toast-container">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} />
        ))}
      </div>
    </div>
  )
}
