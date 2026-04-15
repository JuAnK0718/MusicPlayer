package com.musicplayer.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * Represents a song node in the doubly linked list.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Song {
    private String id;
    private String title;
    private String artist;
    private String album;
    private int durationSeconds;
    private String coverUrl;
    private String spotifyId;
    private String previewUrl;
    private String genre;
    private int year;
}
