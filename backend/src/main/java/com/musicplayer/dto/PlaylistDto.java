package com.musicplayer.dto;

import com.musicplayer.model.Song;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Data Transfer Objects for the Music Player API.
 */
public class PlaylistDto {

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class AddSongRequest {
        private Song song;
        private String position; // "front", "end", or a number as string
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class PlaylistStateResponse {
        private List<Song> songs;
        private String currentSongId;
        private int size;
        private boolean isLooping;
        private boolean hasNext;
        private boolean hasPrevious;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class ActionResponse {
        private boolean success;
        private String message;
        private Song currentSong;
        private String currentSongId;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class NavigationResponse {
        private boolean success;
        private Song song;
        private String message;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class SetCurrentRequest {
        private String songId;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class LoopRequest {
        private boolean looping;
    }
}
