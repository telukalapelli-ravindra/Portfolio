package com.portfolio.dto;

import java.util.Objects;

public class LoginResponseDTO {

	private int loginId;
	private String username;
	private AdminDetailsResponseDTO adminDetails;
	
	public LoginResponseDTO() {
		
	}

	public int getLoginId() {
		return loginId;
	}

	public void setLoginId(int loginId) {
		this.loginId = loginId;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public AdminDetailsResponseDTO getAdminDetails() {
		return adminDetails;
	}

	public void setAdminDetails(AdminDetailsResponseDTO adminDetails) {
		this.adminDetails = adminDetails;
	}

	@Override
	public int hashCode() {
		return Objects.hash(adminDetails, loginId, username);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		LoginResponseDTO other = (LoginResponseDTO) obj;
		return Objects.equals(adminDetails, other.adminDetails) && loginId == other.loginId
				&& Objects.equals(username, other.username);
	}

	@Override
	public String toString() {
		return "LoginResponseDTO [loginId=" + loginId + ", username=" + username + ", adminDetails=" + adminDetails
				+ "]";
	}
	
	
}
