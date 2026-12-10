package com.portfolio.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class AdminDetailsExceptionHandler {

	private static final Logger log = LoggerFactory.getLogger(AdminDetailsExceptionHandler.class);
	
	@ExceptionHandler
	public ResponseEntity<String> notFound(NotFoundException notFound){
		log.error("NotFoundException caught: {}", notFound.getMessage());
		
		return new ResponseEntity<String>(notFound.getMessage(),HttpStatus.NOT_FOUND);
	}

}
