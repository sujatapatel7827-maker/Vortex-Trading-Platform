package com.trading.controller;

import com.trading.model.Watchlist;
import com.trading.service.WatchlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/watchlist")
public class WatchlistController {
    private final WatchlistService watchlistService;

    public WatchlistController(WatchlistService watchlistService) {
        this.watchlistService = watchlistService;
    }

    @PostMapping("/add")
    public ResponseEntity<String> addToWatchlist(Authentication authentication, @RequestBody Map<String, Long> request) {
        watchlistService.addToWatchlist(authentication.getName(), request.get("stockId"));
        return ResponseEntity.ok("Added to watchlist");
    }

    @DeleteMapping("/remove/{stockId}")
    public ResponseEntity<String> removeFromWatchlist(Authentication authentication, @PathVariable Long stockId) {
        watchlistService.removeFromWatchlist(authentication.getName(), stockId);
        return ResponseEntity.ok("Removed from watchlist");
    }

    @GetMapping("/all")
    public ResponseEntity<List<Watchlist>> getWatchlist(Authentication authentication) {
        return ResponseEntity.ok(watchlistService.getWatchlist(authentication.getName()));
    }
}
