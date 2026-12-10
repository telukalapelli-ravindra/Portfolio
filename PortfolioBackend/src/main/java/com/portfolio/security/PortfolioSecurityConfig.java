package com.portfolio.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@SpringBootConfiguration
public class PortfolioSecurityConfig {

	private static final Logger log = LoggerFactory.getLogger(PortfolioSecurityConfig.class);
	
	@Autowired
	private JwtFilter jwtFilter;

	@Bean
	PasswordEncoder getPasswordEncoder() {
		log.info("Configuring BCryptPasswordEncoder bean");
		return new BCryptPasswordEncoder();
	}
	
   @Bean
   SecurityFilterChain securityFilterChain(HttpSecurity http) {
	log.info("Configuring SecurityFilterChain with stateless JWT authentication");
	return   http.csrf(csrf -> csrf.disable())
	        .authorizeHttpRequests(
	        		auth ->
	        		       auth.requestMatchers("/login","/signup","/auth/update/pwrd","/admin/{id}","/admin/name/{fullName}", "/swagger-ui/**",
	        		                "/swagger-ui.html",
	        		                "/v3/api-docs/**").permitAll()
	        		       .anyRequest().authenticated()
	        		)
	        .addFilterBefore(jwtFilter,UsernamePasswordAuthenticationFilter.class)
	        .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
	        .build();
   }
   
   @Bean
   AuthenticationManager getAuthManager(AuthenticationConfiguration config) {
	   log.info("Configuring AuthenticationManager bean");
	   return config.getAuthenticationManager();
   }
}
