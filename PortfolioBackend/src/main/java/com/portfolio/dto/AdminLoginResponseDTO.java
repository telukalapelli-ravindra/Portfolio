package com.portfolio.dto;

import java.util.Objects;

public class AdminLoginResponseDTO {

	private String loginId;
	private String username;
	
	public AdminLoginResponseDTO() {
		
	}

	public AdminLoginResponseDTO(String loginId, String username) {
		super();
		this.loginId = loginId;
		this.username = username;
	}

	@Override
	public int hashCode() {
		return Objects.hash(loginId, username);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminLoginResponseDTO other = (AdminLoginResponseDTO) obj;
		return Objects.equals(loginId, other.loginId) && Objects.equals(username, other.username);
	}

	@Override
	public String toString() {
		return "AdminLoginResponseDTO [loginId=" + loginId + ", username=" + username + "]";
	}
	
	
}
