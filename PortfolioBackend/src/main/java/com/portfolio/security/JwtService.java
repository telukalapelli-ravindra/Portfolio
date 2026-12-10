package com.portfolio.security;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

	private static final Logger log = LoggerFactory.getLogger(JwtService.class);

	@Value("${jwt.secret.key}")
	private String secretKey;
	
	@Value("${jwt.expiration}")
	private long jwtExpiration;
	
	public SecretKey getSecretKey() {
		byte[] key = Decoders.BASE64.decode(secretKey);
		SecretKey hmacShaKeyFor = Keys.hmacShaKeyFor(key);
		
		return hmacShaKeyFor;
	}
	
	public String generateToken(String username) {
		return generateToken(username, new HashMap<>());
	}
	
	public String generateToken(String username,Map<String, Object> claims){
		log.debug("Generating JWT token for username: {}", username);
		return Jwts.builder()
		    .claims(claims)
		    .subject(username)
		    .issuedAt(new Date(System.currentTimeMillis()))
		    .expiration(new Date(System.currentTimeMillis()+jwtExpiration))
		    .signWith(getSecretKey())
		    .compact();
	}
	
	public String getUsername(String jwtToken) {
		log.debug("Extracting username from JWT token");
		return extractClaims(jwtToken, new Function<Claims, String>() {

			@Override
			public String  apply(Claims t) {
				return t.getSubject();
			}
			
		});
	}
	
	public boolean isValid(String jwtToken,String username) {
		log.debug("Validating JWT token for username: {}", username);
		return !isExpired(jwtToken)&& getUsername(jwtToken).equals(username);
	}
	
	public boolean isExpired(String token) {
		log.debug("Checking if JWT token is expired");
		Date date = extractClaims(token, n -> n.getExpiration());
		boolean expired= date.before(new Date(System.currentTimeMillis()));
		log.debug("Jwt expired:{}",expired);
		return expired;
		
	}
	
	public <T> T extractClaims(String jwtToken, Function<Claims, T> claimsResolver) {
		Claims claims = extractAllClaims(jwtToken);
		return claimsResolver.apply(claims);
		
	}
	
	public Claims extractAllClaims(String jwtToken) {
		log.debug("Parsing all claims from JWT token");
		return Jwts.parser()
		     .verifyWith(getSecretKey())
		     .build()
             .parseSignedClaims(jwtToken)
             .getPayload();
	}
}
