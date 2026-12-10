package com.portfolio.dto;

import java.util.Objects;

public class AdminSocialMediaLinksRequestDTO {

	private String emailId;
	private String linkedinId;
	private String githubLink;

	public AdminSocialMediaLinksRequestDTO() {

	}

	public AdminSocialMediaLinksRequestDTO(String emailId, String linkedinId, String githubLink) {
		super();
		this.emailId = emailId;
		this.linkedinId = linkedinId;
		this.githubLink = githubLink;
	}

	public String getEmailId() {
		return emailId;
	}

	public void setEmailId(String emailId) {
		this.emailId = emailId;
	}

	public String getLinkedinId() {
		return linkedinId;
	}

	public void setLinkedinId(String linkedinId) {
		this.linkedinId = linkedinId;
	}

	public String getGithubLink() {
		return githubLink;
	}

	public void setGithubLink(String githubLink) {
		this.githubLink = githubLink;
	}

	@Override
	public int hashCode() {
		return Objects.hash(emailId, githubLink, linkedinId);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminSocialMediaLinksRequestDTO other = (AdminSocialMediaLinksRequestDTO) obj;
		return Objects.equals(emailId, other.emailId) && Objects.equals(githubLink, other.githubLink)
				&& Objects.equals(linkedinId, other.linkedinId);
	}

	@Override
	public String toString() {
		return "AdminSocialMediaLinksRequestDTO [emailId=" + emailId + ", linkedinId=" + linkedinId + ", githubLink="
				+ githubLink + "]";
	}

}
