package com.trading.service;

import com.trading.model.*;
import com.trading.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WatchlistService {
    private final WatchlistRepository watchlistRepository;
    private final UserRepository userRepository;
    private final StockRepository stockRepository;

    public WatchlistService(WatchlistRepository watchlistRepository, UserRepository userRepository, StockRepository stockRepository) {
        this.watchlistRepository = watchlistRepository;
        this.userRepository = userRepository;
        this.stockRepository = stockRepository;
    }

    public void addToWatchlist(String email, Long stockId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Stock stock = stockRepository.findById(stockId).orElseThrow();
        
        if (watchlistRepository.findByUserAndStock(user, stock).isEmpty()) {
            Watchlist watchlist = new Watchlist();
            watchlist.setUser(user);
            watchlist.setStock(stock);
            watchlistRepository.save(watchlist);
        }
    }

    public void removeFromWatchlist(String email, Long stockId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Stock stock = stockRepository.findById(stockId).orElseThrow();
        watchlistRepository.findByUserAndStock(user, stock).ifPresent(watchlistRepository::delete);
    }

    public List<Watchlist> getWatchlist(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return watchlistRepository.findByUser(user);
    }
}
