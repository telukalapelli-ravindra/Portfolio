package com.portfolio.service;

import org.springframework.http.ResponseEntity;

import com.portfolio.dto.APIResponseDTO;
import com.portfolio.dto.AdminLoginRequestDTO;
import com.portfolio.dto.AdminSignUpDTO;



public interface AdminLoginDetailsService {

	public ResponseEntity<String> signUp(AdminSignUpDTO signUpDto);
    public ResponseEntity<APIResponseDTO<String>> validateUser(AdminLoginRequestDTO adminLoginRequestDTO);
    public ResponseEntity<String> updatePassword(AdminSignUpDTO signUpDto);
}
