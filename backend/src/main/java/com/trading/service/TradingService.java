package com.trading.service;

import com.trading.model.*;
import com.trading.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TradingService {
    private final UserRepository userRepository;
    private final StockRepository stockRepository;
    private final PortfolioRepository portfolioRepository;
    private final TransactionRepository transactionRepository;

    public TradingService(UserRepository userRepository, StockRepository stockRepository, PortfolioRepository portfolioRepository, TransactionRepository transactionRepository) {
        this.userRepository = userRepository;
        this.stockRepository = stockRepository;
        this.portfolioRepository = portfolioRepository;
        this.transactionRepository = transactionRepository;
    }

    @Transactional
    public void buyStock(String email, Long stockId, Integer quantity) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Stock stock = stockRepository.findById(stockId).orElseThrow();
        
        BigDecimal totalAmount = stock.getCurrentPrice().multiply(BigDecimal.valueOf(quantity));
        
        if (user.getBalance().compareTo(totalAmount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        user.setBalance(user.getBalance().subtract(totalAmount));
        userRepository.save(user);

        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setStock(stock);
        transaction.setType(Transaction.TransactionType.BUY);
        transaction.setQuantity(quantity);
        transaction.setPrice(stock.getCurrentPrice());
        transaction.setTotalAmount(totalAmount);
        transaction.setCreatedAt(LocalDateTime.now());
        transactionRepository.save(transaction);

        Portfolio portfolio = portfolioRepository.findByUserAndStock(user, stock)
                .orElse(new Portfolio(null, user, stock, 0, BigDecimal.ZERO));
        
        int newQuantity = portfolio.getQuantity() + quantity;
        BigDecimal newAvgPrice = (portfolio.getAvgBuyPrice().multiply(BigDecimal.valueOf(portfolio.getQuantity()))
                .add(totalAmount)).divide(BigDecimal.valueOf(newQuantity), 2, BigDecimal.ROUND_HALF_UP);
        
        portfolio.setQuantity(newQuantity);
        portfolio.setAvgBuyPrice(newAvgPrice);
        portfolioRepository.save(portfolio);
    }

    @Transactional
    public void sellStock(String email, Long stockId, Integer quantity) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Stock stock = stockRepository.findById(stockId).orElseThrow();
        Portfolio portfolio = portfolioRepository.findByUserAndStock(user, stock)
                .orElseThrow(() -> new RuntimeException("No holdings for this stock"));

        if (portfolio.getQuantity() < quantity) {
            throw new RuntimeException("Insufficient shares");
        }

        BigDecimal totalAmount = stock.getCurrentPrice().multiply(BigDecimal.valueOf(quantity));
        user.setBalance(user.getBalance().add(totalAmount));
        userRepository.save(user);

        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setStock(stock);
        transaction.setType(Transaction.TransactionType.SELL);
        transaction.setQuantity(quantity);
        transaction.setPrice(stock.getCurrentPrice());
        transaction.setTotalAmount(totalAmount);
        transaction.setCreatedAt(LocalDateTime.now());
        transactionRepository.save(transaction);

        if (portfolio.getQuantity().equals(quantity)) {
            portfolioRepository.delete(portfolio);
        } else {
            portfolio.setQuantity(portfolio.getQuantity() - quantity);
            portfolioRepository.save(portfolio);
        }
    }

    public List<Portfolio> getPortfolio(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return portfolioRepository.findByUser(user);
    }

    public List<Transaction> getTransactions(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return transactionRepository.findByUserOrderByCreatedAtDesc(user);
    }
}
