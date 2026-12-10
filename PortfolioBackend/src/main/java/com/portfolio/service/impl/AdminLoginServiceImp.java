package com.portfolio.service.impl;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.portfolio.dto.APIResponseDTO;
import com.portfolio.dto.AdminLoginRequestDTO;
import com.portfolio.dto.AdminSignUpDTO;
import com.portfolio.entities.AdminLoginDetails;
import com.portfolio.exception.NotFoundException;
import com.portfolio.repository.AdminLoginDetailsRepository;
import com.portfolio.security.JwtService;
import com.portfolio.service.AdminLoginDetailsService;


@Service
public class AdminLoginServiceImp implements AdminLoginDetailsService{
	
	private static final Logger log = LoggerFactory.getLogger(AdminLoginServiceImp.class);
	
	@Autowired
	private AdminLoginDetailsRepository loginDao;

	@Autowired
	private PasswordEncoder encoder;
	
	@Autowired
	private AuthenticationManager authManager;
	
	@Autowired
	private JwtService jwtService;
	
	
	@Override
	public ResponseEntity<String> signUp(AdminSignUpDTO signUpDto) {
		log.info("Creating account for username: {}", signUpDto.getUsername());
		
		AdminLoginDetails loginDetails=new AdminLoginDetails();
		BeanUtils.copyProperties(signUpDto, loginDetails);
		loginDetails.setPassword(encoder.encode(signUpDto.getPassword()));
		
		loginDao.save(loginDetails);
		log.info("Account created successfully for username: {}", signUpDto.getUsername());
		
		return ResponseEntity.status(HttpStatus.OK).body("Account is successfully created");
	}

	@Override
	public ResponseEntity<APIResponseDTO<String>> validateUser(AdminLoginRequestDTO adminLoginRequestDTO) {
		log.info("Validating user: {}", adminLoginRequestDTO.getUsername());
		try {
			Authentication authenticate = authManager.authenticate(new UsernamePasswordAuthenticationToken(adminLoginRequestDTO.getUsername(), adminLoginRequestDTO.getPassword()));
			String token = jwtService.generateToken(authenticate.getName());
			log.info("Login successful for username: {}", authenticate.getName());
			return ResponseEntity.ok(new APIResponseDTO<>("Login is SuccessFull", token));
		}
		catch (AuthenticationException e) {
			log.warn("Login failed for username: {}, reason: {}", adminLoginRequestDTO.getUsername(), e.getMessage());
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new APIResponseDTO<>("Failed to login, "+e.getMessage(),null));

		}
	}

	@Override
	public ResponseEntity<String> updatePassword(AdminSignUpDTO signUpDto) {
		log.debug("Attempting password update for user:{}",signUpDto.getUsername());
		try {
			AdminLoginDetails adminLoginDetails = loginDao.findByUsername(signUpDto.getUsername()).orElseThrow(() -> {
				log.debug("Failed to update Password for User:{}",signUpDto.getUsername());
				return new NotFoundException("User with username: "+signUpDto.getUsername()+" is not found");
			});
			adminLoginDetails.setPassword(encoder.encode(signUpDto.getPassword()));
			loginDao.save(adminLoginDetails);
			log.info("Password Updated for Username:{}",adminLoginDetails.getUsername());
		}
		catch (Exception e) {
			log.error("Unexpected error during password update", e);
			return ResponseEntity.internalServerError().body("Password update attemp is failed");
		}
		
		return ResponseEntity.ok("Password SuccessFully update");
	}

	
}
