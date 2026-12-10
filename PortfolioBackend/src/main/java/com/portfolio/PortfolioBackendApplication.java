package com.portfolio;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PortfolioBackendApplication {

	private static final Logger log = LoggerFactory.getLogger(PortfolioBackendApplication.class);

	public static void main(String[] args) {
		log.info("Starting PortfolioBackendApplication...");
		SpringApplication.run(PortfolioBackendApplication.class, args);
		log.info("PortfolioBackendApplication started successfully.");
	}

}
