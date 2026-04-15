package com.musicplayer.controller;

import com.musicplayer.dto.PlaylistDto.*;
import com.musicplayer.model.Song;
import com.musicplayer.service.PlaylistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

/**
 * REST Controller for the Music Player Playlist API.
 * Exposes all doubly linked list operations as HTTP endpoints.
 */
@RestController
@RequestMapping("/api/playlist")
@CrossOrigin(origins = "*")
public class PlaylistController {

    private final PlaylistService playlistService;

    @Autowired
    public PlaylistController(PlaylistService playlistService) {
        this.playlistService = playlistService;
    }

    // ─────────────────────────────────────────────
    // STATE
    // ─────────────────────────────────────────────

    /**
     * GET /api/playlist/state
     * Returns the full playlist state.
     */
    @GetMapping("/state")
    public ResponseEntity<PlaylistStateResponse> getState() {
        return ResponseEntity.ok(new PlaylistStateResponse(
                playlistService.getAllSongs(),
                playlistService.getCurrentSongId(),
                playlistService.getSize(),
                playlistService.isLooping(),
                playlistService.hasNext(),
                playlistService.hasPrevious()
        ));
    }

    // ─────────────────────────────────────────────
    // ADD
    // ─────────────────────────────────────────────

    /**
     * POST /api/playlist/add
     * Add a song. Body: { song: {...}, position: "front" | "end" | "3" }
     */
    @PostMapping("/add")
    public ResponseEntity<ActionResponse> addSong(@RequestBody AddSongRequest request) {
        Song song = request.getSong();

        // Auto-generate ID if missing
        if (song.getId() == null || song.getId().isBlank()) {
            song.setId(UUID.randomUUID().toString());
        }

        String pos = request.getPosition();
        if (pos == null || pos.equalsIgnoreCase("end")) {
            playlistService.addToEnd(song);
        } else if (pos.equalsIgnoreCase("front")) {
            playlistService.addToFront(song);
        } else {
            try {
                int index = Integer.parseInt(pos);
                playlistService.addAtPosition(song, index);
            } catch (NumberFormatException e) {
                playlistService.addToEnd(song);
            }
        }

        return ResponseEntity.ok(new ActionResponse(
                true,
                "Canción agregada correctamente",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }

    // ─────────────────────────────────────────────
    // REMOVE
    // ─────────────────────────────────────────────

    /**
     * DELETE /api/playlist/remove/{songId}
     */
    @DeleteMapping("/remove/{songId}")
    public ResponseEntity<ActionResponse> removeSong(@PathVariable String songId) {
        boolean removed = playlistService.removeSong(songId);

        return ResponseEntity.ok(new ActionResponse(
                removed,
                removed ? "Canción eliminada" : "Canción no encontrada",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }

    /**
     * DELETE /api/playlist/clear
     */
    @DeleteMapping("/clear")
    public ResponseEntity<ActionResponse> clearPlaylist() {
        playlistService.clearPlaylist();
        return ResponseEntity.ok(new ActionResponse(true, "Lista limpiada", null, null));
    }

    // ─────────────────────────────────────────────
    // NAVIGATION
    // ─────────────────────────────────────────────

    /**
     * POST /api/playlist/forward
     * Advance to the next song.
     */
    @PostMapping("/forward")
    public ResponseEntity<NavigationResponse> goForward() {
        Song next = playlistService.goForward();
        boolean success = next != null;
        return ResponseEntity.ok(new NavigationResponse(
                success,
                next,
                success ? "Avanzando canción" : "No hay siguiente canción"
        ));
    }

    /**
     * POST /api/playlist/backward
     * Go back to the previous song.
     */
    @PostMapping("/backward")
    public ResponseEntity<NavigationResponse> goBackward() {
        Song prev = playlistService.goBackward();
        boolean success = prev != null;
        return ResponseEntity.ok(new NavigationResponse(
                success,
                prev,
                success ? "Retrocediendo canción" : "No hay canción anterior"
        ));
    }

    /**
     * POST /api/playlist/current
     * Set the current song by ID.
     */
    @PostMapping("/current")
    public ResponseEntity<ActionResponse> setCurrentSong(@RequestBody SetCurrentRequest request) {
        boolean success = playlistService.setCurrentSong(request.getSongId());
        return ResponseEntity.ok(new ActionResponse(
                success,
                success ? "Canción seleccionada" : "Canción no encontrada",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }

    // ─────────────────────────────────────────────
    // REORDER
    // ─────────────────────────────────────────────

    /**
     * POST /api/playlist/move-forward/{songId}
     * Move a song one position forward (toward the end).
     */
    @PostMapping("/move-forward/{songId}")
    public ResponseEntity<ActionResponse> moveSongForward(@PathVariable String songId) {
        boolean moved = playlistService.moveSongForward(songId);
        return ResponseEntity.ok(new ActionResponse(
                moved,
                moved ? "Canción adelantada" : "No se puede adelantar más",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }

    /**
     * POST /api/playlist/move-backward/{songId}
     * Move a song one position backward (toward the front).
     */
    @PostMapping("/move-backward/{songId}")
    public ResponseEntity<ActionResponse> moveSongBackward(@PathVariable String songId) {
        boolean moved = playlistService.moveSongBackward(songId);
        return ResponseEntity.ok(new ActionResponse(
                moved,
                moved ? "Canción retrocedida" : "No se puede retroceder más",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }

    // ─────────────────────────────────────────────
    // SETTINGS
    // ─────────────────────────────────────────────

    /**
     * POST /api/playlist/loop
     * Toggle looping mode.
     */
    @PostMapping("/loop")
    public ResponseEntity<ActionResponse> setLooping(@RequestBody LoopRequest request) {
        playlistService.setLooping(request.isLooping());
        return ResponseEntity.ok(new ActionResponse(
                true,
                request.isLooping() ? "Modo repetición activado" : "Modo repetición desactivado",
                playlistService.getCurrentSong(),
                playlistService.getCurrentSongId()
        ));
    }
}
