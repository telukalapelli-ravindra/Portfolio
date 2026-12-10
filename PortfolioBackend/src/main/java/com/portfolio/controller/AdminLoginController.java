package com.portfolio.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.APIResponseDTO;
import com.portfolio.dto.AdminLoginRequestDTO;
import com.portfolio.dto.AdminSignUpDTO;
import com.portfolio.service.AdminLoginDetailsService;


@RestController
public class AdminLoginController {

	private static final Logger log = LoggerFactory.getLogger(AdminLoginController.class);
	
	@Autowired
	private AdminLoginDetailsService loginService;

	@PostMapping("/signup")
	public ResponseEntity<String> signUp(@RequestBody AdminSignUpDTO signUpDto){
		log.info("POST /signup - Signing up user: {}", signUpDto.getUsername());
		return loginService.signUp(signUpDto);
	}
	
	@PostMapping("/login")
	public ResponseEntity<APIResponseDTO<String>> validateUer(@RequestBody AdminLoginRequestDTO adminLoginRequestDTO){
		log.info("POST /login - Validating login for username: {}", adminLoginRequestDTO.getUsername());
		return loginService.validateUser(adminLoginRequestDTO);
	}
	
	@PatchMapping("/auth/update/pwrd")
	public ResponseEntity<String> updatePassword(@RequestBody AdminSignUpDTO signUpDto){
		log.info("PATCH /auth/update/pwrd - Updating password for username: {}",signUpDto.getUsername());
		return loginService.updatePassword(signUpDto);
	}
}
