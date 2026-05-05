package com.trading;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.CommandLineRunner;
import com.trading.repository.StockRepository;
import com.trading.model.Stock;
import java.math.BigDecimal;
import java.util.List;

@SpringBootApplication
public class TradingAppApplication {
	public static void main(String[] args) {
		SpringApplication.run(TradingAppApplication.class, args);
	}

	@Bean
	public CommandLineRunner seedData(StockRepository repository) {
		return args -> {
			if (repository.count() == 0) {
				repository.saveAll(List.of(
					new Stock(null, "AAPL", "Apple Inc.", new BigDecimal("185.92"), new BigDecimal("1.25"), null),
					new Stock(null, "TSLA", "Tesla, Inc.", new BigDecimal("171.05"), new BigDecimal("-2.45"), null),
					new Stock(null, "AMZN", "Amazon.com, Inc.", new BigDecimal("178.22"), new BigDecimal("0.85"), null),
					new Stock(null, "GOOGL", "Alphabet Inc.", new BigDecimal("154.34"), new BigDecimal("1.10"), null),
					new Stock(null, "MSFT", "Microsoft Corp.", new BigDecimal("420.45"), new BigDecimal("0.55"), null),
					new Stock(null, "NVDA", "NVIDIA Corp.", new BigDecimal("875.28"), new BigDecimal("3.20"), null)
				));
			}
		};
	}
}
