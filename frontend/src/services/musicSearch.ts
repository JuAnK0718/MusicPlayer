import { SpotifyTrack } from '../types';

// Using iTunes Search API as a free alternative that doesn't require auth
// This gives us real music data including preview URLs
const ITUNES_BASE = 'https://itunes.apple.com/search';

export interface MusicSearchResult {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  durationSeconds: number;
  previewUrl: string | null;
  year: number;
  genre: string;
  spotifyUrl?: string;
}

export async function searchMusic(query: string): Promise<MusicSearchResult[]> {
  if (!query.trim()) return [];

  try {
    const url = `${ITUNES_BASE}?term=${encodeURIComponent(query)}&media=music&limit=20&entity=song`;
    const response = await fetch(url);
    const data = await response.json();

    return data.results.map((track: any): MusicSearchResult => ({
      id: track.trackId?.toString() || Math.random().toString(),
      title: track.trackName || 'Desconocido',
      artist: track.artistName || 'Artista desconocido',
      album: track.collectionName || 'Álbum desconocido',
      coverUrl: track.artworkUrl100?.replace('100x100', '300x300') || '',
      durationSeconds: Math.round((track.trackTimeMillis || 0) / 1000),
      previewUrl: track.previewUrl || null,
      year: track.releaseDate ? new Date(track.releaseDate).getFullYear() : 0,
      genre: track.primaryGenreName || '',
      spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(track.trackName + ' ' + track.artistName)}`,
    }));
  } catch (error) {
    console.error('Error searching music:', error);
    return [];
  }
}

// Dummy songs to pre-populate the playlist for demo
export const DEMO_SONGS: MusicSearchResult[] = [
  {
    id: 'demo-1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png',
    durationSeconds: 200,
    previewUrl: null,
    year: 2019,
    genre: 'Synth-pop',
    spotifyUrl: 'https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b',
  },
  {
    id: 'demo-2',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/8/8a/Ed_Sheeran_-_Divide.png',
    durationSeconds: 234,
    previewUrl: null,
    year: 2017,
    genre: 'Pop',
    spotifyUrl: 'https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3',
  },
  {
    id: 'demo-3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/b/bf/Dua_Lipa_-_Future_Nostalgia_%28Official_Album_Cover%29.png',
    durationSeconds: 203,
    previewUrl: null,
    year: 2020,
    genre: 'Dance-pop',
    spotifyUrl: 'https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9',
  },
];
