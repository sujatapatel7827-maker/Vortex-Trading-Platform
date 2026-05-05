package com.trading.service;

import com.trading.model.Stock;
import com.trading.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
public class StockService {
    private final StockRepository repository;
    private final Random random = new Random();

    public StockService(StockRepository repository) {
        this.repository = repository;
    }

    public List<Stock> getAllStocks() {
        return repository.findAll();
    }

    public Stock getStockById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public void updatePrices() {
        List<Stock> stocks = repository.findAll();
        for (Stock stock : stocks) {
            BigDecimal currentPrice = stock.getCurrentPrice();
            double changePercent = (random.nextDouble() * 4) - 2; // -2% to +2%
            BigDecimal changeAmount = currentPrice.multiply(BigDecimal.valueOf(changePercent / 100));
            stock.setCurrentPrice(currentPrice.add(changeAmount));
            stock.setChangePercent(BigDecimal.valueOf(changePercent));
            stock.setLastUpdated(LocalDateTime.now());
            repository.save(stock);
        }
    }
}
