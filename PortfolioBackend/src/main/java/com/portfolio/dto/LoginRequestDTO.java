package com.portfolio.dto;

import java.util.Objects;

public class LoginRequestDTO {

	private String username;
	private String password;
	private int loginCode;
	
	public LoginRequestDTO() {
		
	}

	public LoginRequestDTO(String username, String password, int loginCode) {
		super();
		this.username = username;
		this.password = password;
		this.loginCode = loginCode;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public int getLoginCode() {
		return loginCode;
	}

	public void setLoginCode(int loginCode) {
		this.loginCode = loginCode;
	}

	@Override
	public int hashCode() {
		return Objects.hash(loginCode, password, username);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		LoginRequestDTO other = (LoginRequestDTO) obj;
		return loginCode == other.loginCode && Objects.equals(password, other.password)
				&& Objects.equals(username, other.username);
	}

	@Override
	public String toString() {
		return "LoginRequestDTO [username=" + username + ", password=" + password + ", loginCode=" + loginCode + "]";
	}
	
	
}
