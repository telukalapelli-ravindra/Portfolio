package com.portfolio.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.portfolio.entities.AdminLoginDetails;
import com.portfolio.exception.NotFoundException;
import com.portfolio.repository.AdminLoginDetailsRepository;

@Service
public class UserService implements UserDetailsService{

	private static final Logger log = LoggerFactory.getLogger(UserService.class);
	

	@Autowired
	private AdminLoginDetailsRepository adminLoginDao;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		log.debug("Loading user details for username: {}", username);
		
		AdminLoginDetails loginDetails = adminLoginDao.findByUsername(username).orElseThrow(() -> new NotFoundException("Username not Found"));
		
		UserDetails userDetails = User.builder().username(loginDetails.getUsername())
		              .password(loginDetails.getPassword())
		              .build();
		log.debug("User details loaded successfully for username: {}", username);
		
		return userDetails;
	}

}
