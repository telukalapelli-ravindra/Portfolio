package com.portfolio.security;

import java.io.IOException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Service
public class JwtFilter extends OncePerRequestFilter{

	private static final Logger log = LoggerFactory.getLogger(JwtFilter.class);
	
	@Autowired
	private JwtService jwtService;
	
	@Autowired
	private UserService userService;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
		
	
		
		final String auth = request.getHeader("Authorization");
		
		if(auth==null || !auth.startsWith("Bearer ")) {
			log.debug("No Bearer token found in Authorization header for request: {}", request.getRequestURI());
			filterChain.doFilter(request, response);
			return;
		}
		
		final String token = auth.substring(7);
		
		 final String username ;
		
			try {
				username= jwtService.getUsername(token);
			}
			catch (Exception e) {
				log.warn("Failed to extract username from JWT token: {}", e.getMessage());
				response.setStatus(HttpServletResponse.SC_FORBIDDEN);
				filterChain.doFilter(request, response);
				return;
			}
		
		
		UserDetails userDetails;
		try {
			userDetails= userService.loadUserByUsername(username);
			log.debug("Loaded user details for username: {}", username);
		}
		catch (Exception e) {
			log.error("Failed to load user details for username: {}, error: {}", username, e.getMessage());
			response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
			
			return;
		}
		
		if(jwtService.isValid(token, username) && SecurityContextHolder.getContext().getAuthentication()==null) {
			if(userDetails!=null) {

				SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(username, null, null));
				log.debug("JWT validated and security context set for username: {}", username);
			}
		}
		
		filterChain.doFilter(request, response);
		
		
	}
	

}
