package com.trading.controller;

import com.trading.model.Portfolio;
import com.trading.model.Transaction;
import com.trading.service.TradingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trade")
public class TradingController {
    private final TradingService tradingService;

    public TradingController(TradingService tradingService) {
        this.tradingService = tradingService;
    }

    @PostMapping("/buy")
    public ResponseEntity<String> buyStock(Authentication authentication, @RequestBody Map<String, Object> request) {
        tradingService.buyStock(authentication.getName(), 
            Long.valueOf(request.get("stockId").toString()), 
            Integer.valueOf(request.get("quantity").toString()));
        return ResponseEntity.ok("Purchase successful");
    }

    @PostMapping("/sell")
    public ResponseEntity<String> sellStock(Authentication authentication, @RequestBody Map<String, Object> request) {
        tradingService.sellStock(authentication.getName(), 
            Long.valueOf(request.get("stockId").toString()), 
            Integer.valueOf(request.get("quantity").toString()));
        return ResponseEntity.ok("Sale successful");
    }

    @GetMapping("/portfolio")
    public ResponseEntity<List<Portfolio>> getPortfolio(Authentication authentication) {
        return ResponseEntity.ok(tradingService.getPortfolio(authentication.getName()));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getTransactions(Authentication authentication) {
        return ResponseEntity.ok(tradingService.getTransactions(authentication.getName()));
    }
}
