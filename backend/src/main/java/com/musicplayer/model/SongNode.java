package com.musicplayer.model;

/**
 * Node in the doubly linked list for the music playlist.
 * Each node holds a Song and pointers to previous and next nodes.
 */
public class SongNode {
    public Song song;
    public SongNode prev;
    public SongNode next;

    public SongNode(Song song) {
        this.song = song;
        this.prev = null;
        this.next = null;
    }
}
