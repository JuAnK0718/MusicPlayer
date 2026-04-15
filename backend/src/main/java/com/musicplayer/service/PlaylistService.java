package com.musicplayer.service;

import com.musicplayer.model.Song;
import com.musicplayer.model.SongNode;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/**
 * Doubly Linked List implementation for the music playlist.
 * Supports: add to front, add to end, add at position,
 * remove, forward, backward, shuffle, and more.
 */
@Service
public class PlaylistService {

    private SongNode head;
    private SongNode tail;
    private SongNode current;
    private int size;
    private boolean isShuffled;
    private boolean isLooping;

    public PlaylistService() {
        this.head = null;
        this.tail = null;
        this.current = null;
        this.size = 0;
        this.isShuffled = false;
        this.isLooping = false;
    }

    // ─────────────────────────────────────────────
    // ADD OPERATIONS
    // ─────────────────────────────────────────────

    /**
     * Add a song to the beginning of the playlist.
     */
    public void addToFront(Song song) {
        SongNode newNode = new SongNode(song);

        if (head == null) {
            head = newNode;
            tail = newNode;
            current = newNode;
        } else {
            newNode.next = head;
            head.prev = newNode;
            head = newNode;
        }
        size++;
    }

    /**
     * Add a song to the end of the playlist.
     */
    public void addToEnd(Song song) {
        SongNode newNode = new SongNode(song);

        if (tail == null) {
            head = newNode;
            tail = newNode;
            current = newNode;
        } else {
            newNode.prev = tail;
            tail.next = newNode;
            tail = newNode;
        }
        size++;
    }

    /**
     * Add a song at a specific position (0-indexed).
     * Position 0 = front, position >= size = end.
     */
    public void addAtPosition(Song song, int position) {
        if (position <= 0) {
            addToFront(song);
            return;
        }
        if (position >= size) {
            addToEnd(song);
            return;
        }

        SongNode newNode = new SongNode(song);
        SongNode cursor = head;

        for (int i = 0; i < position - 1; i++) {
            cursor = cursor.next;
        }

        newNode.next = cursor.next;
        newNode.prev = cursor;
        if (cursor.next != null) {
            cursor.next.prev = newNode;
        }
        cursor.next = newNode;
        size++;
    }

    // ─────────────────────────────────────────────
    // REMOVE OPERATIONS
    // ─────────────────────────────────────────────

    /**
     * Remove a song by its ID.
     */
    public boolean removeSong(String songId) {
        SongNode cursor = head;

        while (cursor != null) {
            if (cursor.song.getId().equals(songId)) {
                if (cursor == current) {
                    // Move current pointer before deleting
                    if (cursor.next != null) current = cursor.next;
                    else if (cursor.prev != null) current = cursor.prev;
                    else current = null;
                }

                if (cursor.prev != null) cursor.prev.next = cursor.next;
                else head = cursor.next;

                if (cursor.next != null) cursor.next.prev = cursor.prev;
                else tail = cursor.prev;

                size--;
                return true;
            }
            cursor = cursor.next;
        }
        return false;
    }

    /**
     * Clear the entire playlist.
     */
    public void clearPlaylist() {
        head = null;
        tail = null;
        current = null;
        size = 0;
    }

    // ─────────────────────────────────────────────
    // NAVIGATION OPERATIONS
    // ─────────────────────────────────────────────

    /**
     * Move to the next song (forward).
     * Returns null if at end and not looping.
     */
    public Song goForward() {
        if (current == null) return null;

        if (current.next != null) {
            current = current.next;
            return current.song;
        } else if (isLooping && head != null) {
            current = head;
            return current.song;
        }
        return null;
    }

    /**
     * Move to the previous song (backward).
     * Returns null if at beginning and not looping.
     */
    public Song goBackward() {
        if (current == null) return null;

        if (current.prev != null) {
            current = current.prev;
            return current.song;
        } else if (isLooping && tail != null) {
            current = tail;
            return current.song;
        }
        return null;
    }

    /**
     * Set the current song by ID.
     */
    public boolean setCurrentSong(String songId) {
        SongNode cursor = head;
        while (cursor != null) {
            if (cursor.song.getId().equals(songId)) {
                current = cursor;
                return true;
            }
            cursor = cursor.next;
        }
        return false;
    }

    // ─────────────────────────────────────────────
    // REORDER OPERATIONS
    // ─────────────────────────────────────────────

    /**
     * Move a song one position forward in the list (swap with next).
     */
    public boolean moveSongForward(String songId) {
        SongNode cursor = head;
        while (cursor != null) {
            if (cursor.song.getId().equals(songId)) {
                if (cursor.next == null) return false; // Already at end
                // Swap songs (not nodes)
                Song temp = cursor.song;
                cursor.song = cursor.next.song;
                cursor.next.song = temp;
                return true;
            }
            cursor = cursor.next;
        }
        return false;
    }

    /**
     * Move a song one position backward in the list (swap with prev).
     */
    public boolean moveSongBackward(String songId) {
        SongNode cursor = head;
        while (cursor != null) {
            if (cursor.song.getId().equals(songId)) {
                if (cursor.prev == null) return false; // Already at front
                // Swap songs (not nodes)
                Song temp = cursor.song;
                cursor.song = cursor.prev.song;
                cursor.prev.song = temp;
                return true;
            }
            cursor = cursor.next;
        }
        return false;
    }

    // ─────────────────────────────────────────────
    // QUERY & STATE OPERATIONS
    // ─────────────────────────────────────────────

    /**
     * Get all songs as an ordered list.
     */
    public List<Song> getAllSongs() {
        List<Song> songs = new ArrayList<>();
        SongNode cursor = head;
        while (cursor != null) {
            songs.add(cursor.song);
            cursor = cursor.next;
        }
        return songs;
    }

    /**
     * Get the currently playing song.
     */
    public Song getCurrentSong() {
        return current != null ? current.song : null;
    }

    /**
     * Get the ID of the currently playing song.
     */
    public String getCurrentSongId() {
        return current != null ? current.song.getId() : null;
    }

    /**
     * Check if there is a next song available.
     */
    public boolean hasNext() {
        return current != null && (current.next != null || isLooping);
    }

    /**
     * Check if there is a previous song available.
     */
    public boolean hasPrevious() {
        return current != null && (current.prev != null || isLooping);
    }

    public int getSize() {
        return size;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public boolean isLooping() {
        return isLooping;
    }

    public void setLooping(boolean looping) {
        this.isLooping = looping;
    }

    public boolean isShuffled() {
        return isShuffled;
    }

    /**
     * Get index of a song by ID (0-based).
     */
    public int getSongIndex(String songId) {
        SongNode cursor = head;
        int index = 0;
        while (cursor != null) {
            if (cursor.song.getId().equals(songId)) return index;
            cursor = cursor.next;
            index++;
        }
        return -1;
    }
}
