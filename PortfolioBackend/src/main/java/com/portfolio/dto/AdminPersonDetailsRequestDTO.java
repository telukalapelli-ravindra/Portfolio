package com.portfolio.dto;

import java.util.Objects;

import lombok.Builder;

@Builder
public class AdminPersonDetailsRequestDTO {

	private String bio;
	private String headline;
	private String tagline;
	private String nickname;
	private String fullName;
	private int age;
	private String address;
	private Long phoneNumber;
	
	public AdminPersonDetailsRequestDTO() {
		
	}

	public AdminPersonDetailsRequestDTO(String bio, String headline, String tagline, String nickname, String fullName,
			int age, String address, Long phoneNumber) {
		super();
		this.bio = bio;
		this.headline = headline;
		this.tagline = tagline;
		this.nickname = nickname;
		this.fullName = fullName;
		this.age = age;
		this.address = address;
		this.phoneNumber = phoneNumber;
	}

	public String getBio() {
		return bio;
	}

	public void setBio(String bio) {
		this.bio = bio;
	}

	public String getHeadline() {
		return headline;
	}

	public void setHeadline(String headline) {
		this.headline = headline;
	}

	public String getTagline() {
		return tagline;
	}

	public void setTagline(String tagline) {
		this.tagline = tagline;
	}

	public String getNickname() {
		return nickname;
	}

	public void setNickname(String nickname) {
		this.nickname = nickname;
	}

	public String getFullName() {
		return fullName;
	}

	public void setFullName(String fullName) {
		this.fullName = fullName;
	}

	public int getAge() {
		return age;
	}

	public void setAge(int age) {
		this.age = age;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public Long getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(Long phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	@Override
	public int hashCode() {
		return Objects.hash(address, age, bio, fullName, headline, nickname, phoneNumber, tagline);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminPersonDetailsRequestDTO other = (AdminPersonDetailsRequestDTO) obj;
		return Objects.equals(address, other.address) && age == other.age && Objects.equals(bio, other.bio)
				&& Objects.equals(fullName, other.fullName) && Objects.equals(headline, other.headline)
				&& Objects.equals(nickname, other.nickname) && Objects.equals(phoneNumber, other.phoneNumber)
				&& Objects.equals(tagline, other.tagline);
	}

	@Override
	public String toString() {
		return "AdminPersonDetailsRequestDTO [bio=" + bio + ", headline=" + headline + ", tagline=" + tagline
				+ ", nickname=" + nickname + ", fullName=" + fullName + ", age=" + age + ", address=" + address
				+ ", phoneNumber=" + phoneNumber + "]";
	}
	
	
}
