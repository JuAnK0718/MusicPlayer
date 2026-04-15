import axios from 'axios';
import { PlaylistState, ActionResponse, NavigationResponse, Song } from '../types';

// Use env variable for production, fallback to proxy for dev
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/playlist`
  : '/api/playlist';

const api = axios.create({ baseURL: BASE_URL });

export const playlistApi = {
  getState: (): Promise<PlaylistState> =>
    api.get('/state').then(r => r.data),

  addSong: (song: Song, position: string): Promise<ActionResponse> =>
    api.post('/add', { song, position }).then(r => r.data),

  removeSong: (songId: string): Promise<ActionResponse> =>
    api.delete(`/remove/${songId}`).then(r => r.data),

  clearPlaylist: (): Promise<ActionResponse> =>
    api.delete('/clear').then(r => r.data),

  goForward: (): Promise<NavigationResponse> =>
    api.post('/forward').then(r => r.data),

  goBackward: (): Promise<NavigationResponse> =>
    api.post('/backward').then(r => r.data),

  setCurrentSong: (songId: string): Promise<ActionResponse> =>
    api.post('/current', { songId }).then(r => r.data),

  moveSongForward: (songId: string): Promise<ActionResponse> =>
    api.post(`/move-forward/${songId}`).then(r => r.data),

  moveSongBackward: (songId: string): Promise<ActionResponse> =>
    api.post(`/move-backward/${songId}`).then(r => r.data),

  setLooping: (looping: boolean): Promise<ActionResponse> =>
    api.post('/loop', { looping }).then(r => r.data),
};
