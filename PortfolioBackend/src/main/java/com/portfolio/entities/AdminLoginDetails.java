package com.portfolio.entities;

import java.util.Objects;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Builder;

@Builder
@Document(collection = "AdminLoginDetails")
public class AdminLoginDetails {
 
	@Id
	private String loginId;
	private String username;
	private String password;
	@Builder.Default
	private int loginCode=1234;
	
	public AdminLoginDetails() {
		
	}

	public AdminLoginDetails(String loginId, String username, String password, int loginCode) {
		super();
		this.loginId = loginId;
		this.username = username;
		this.password = password;
		this.loginCode = loginCode;
	}

	public String getLoginId() {
		return loginId;
	}

	public void setLoginId(String loginId) {
		this.loginId = loginId;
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
		return Objects.hash(loginCode, loginId, password, username);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminLoginDetails other = (AdminLoginDetails) obj;
		return loginCode == other.loginCode && Objects.equals(loginId, other.loginId)
				&& Objects.equals(password, other.password) && Objects.equals(username, other.username);
	}

	@Override
	public String toString() {
		return "AdminLoginDetails [loginId=" + loginId + ", username=" + username + ", password=" + password
				+ ", loginCode=" + loginCode + "]";
	}
	
	
}
