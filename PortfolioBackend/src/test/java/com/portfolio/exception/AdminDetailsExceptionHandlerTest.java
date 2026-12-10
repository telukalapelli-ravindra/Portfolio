package com.portfolio.exception;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

class AdminDetailsExceptionHandlerTest {

	@Test
	void notFound_returns404WithExceptionMessage() {
		AdminDetailsExceptionHandler handler = new AdminDetailsExceptionHandler();
		NotFoundException ex = new NotFoundException("Admin id not found");

		ResponseEntity<String> response = handler.notFound(ex);

		assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
		assertEquals("Admin id not found", response.getBody());
	}
}
