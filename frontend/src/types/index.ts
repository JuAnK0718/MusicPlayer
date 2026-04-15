// Song type matching the backend model
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSeconds: number;
  coverUrl: string;
  spotifyId?: string;
  previewUrl?: string;
  genre?: string;
  year?: number;
}

// Playlist state from backend
export interface PlaylistState {
  songs: Song[];
  currentSongId: string | null;
  size: number;
  isLooping: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

// API response types
export interface ActionResponse {
  success: boolean;
  message: string;
  currentSong: Song | null;
  currentSongId: string | null;
}

export interface NavigationResponse {
  success: boolean;
  song: Song | null;
  message: string;
}

// Spotify search result
export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
    release_date: string;
  };
  duration_ms: number;
  preview_url: string | null;
  external_urls: { spotify: string };
}

// Add song form state
export type AddPosition = 'front' | 'end' | 'position';

export interface AddSongForm {
  title: string;
  artist: string;
  album: string;
  durationSeconds: number;
  coverUrl: string;
  genre: string;
  year: number;
  position: AddPosition;
  positionIndex: number;
}
