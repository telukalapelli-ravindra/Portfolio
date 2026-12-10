package com.portfolio.dto;

import java.util.List;
import java.util.Objects;

import lombok.Builder;

@Builder
public class AdminDetailsResponseDTO {

	private String adminId;
	private String bio;
	private String headline;
	private String tagline;
	private String nickname;
	private String fullName;
	private int age;
	private List<AdminSkillsDTO> skillList;
	private List<ProjectsDTO> projectList;
	private String address;
	private String emailId;
	private String linkedInId;
	private String githubLink;
	private Long phoneNumber;
	private List<EducationDetailsDTO> educationDetails;
	private List<CertificateDTO> certificateList;
	private List<ExperienceDTO> experience;
	
	public AdminDetailsResponseDTO() {
		
	}

	public AdminDetailsResponseDTO(String adminId, String bio, String headline, String tagline, String nickname,
			String fullName, int age, List<AdminSkillsDTO> skillList, List<ProjectsDTO> projectList,
			String address, String emailId, String linkedInId, String githubLink, Long phoneNumber,
			List<EducationDetailsDTO> educationDetails, List<CertificateDTO> certificateList,
			List<ExperienceDTO> experience) {
		super();
		this.adminId = adminId;
		this.bio = bio;
		this.headline = headline;
		this.tagline = tagline;
		this.nickname = nickname;
		this.fullName = fullName;
		this.age = age;
		this.skillList = skillList;
		this.projectList = projectList;
		this.address = address;
		this.emailId = emailId;
		this.linkedInId = linkedInId;
		this.githubLink = githubLink;
		this.phoneNumber = phoneNumber;
		this.educationDetails = educationDetails;
		this.certificateList = certificateList;
		this.experience = experience;
	}

	public String getAdminId() {
		return adminId;
	}

	public void setAdminId(String adminId) {
		this.adminId = adminId;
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

	public List<AdminSkillsDTO> getSkillList() {
		return skillList;
	}

	public void setSkillList(List<AdminSkillsDTO> skillList) {
		this.skillList = skillList;
	}

	public List<ProjectsDTO> getProjectList() {
		return projectList;
	}

	public void setProjectList(List<ProjectsDTO> projectList) {
		this.projectList = projectList;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getEmailId() {
		return emailId;
	}

	public void setEmailId(String emailId) {
		this.emailId = emailId;
	}

	public String getLinkedInId() {
		return linkedInId;
	}

	public void setLinkedInId(String linkedInId) {
		this.linkedInId = linkedInId;
	}

	public String getGithubLink() {
		return githubLink;
	}

	public void setGithubLink(String githubLink) {
		this.githubLink = githubLink;
	}

	public Long getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(Long phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	public List<EducationDetailsDTO> getEducationDetails() {
		return educationDetails;
	}

	public void setEducationDetails(List<EducationDetailsDTO> educationDetails) {
		this.educationDetails = educationDetails;
	}

	public List<CertificateDTO> getCertificateList() {
		return certificateList;
	}

	public void setCertificateList(List<CertificateDTO> certificateList) {
		this.certificateList = certificateList;
	}

	public List<ExperienceDTO> getExperience() {
		return experience;
	}

	public void setExperience(List<ExperienceDTO> experience) {
		this.experience = experience;
	}

	@Override
	public int hashCode() {
		return Objects.hash(address, adminId, age, bio, certificateList, educationDetails, emailId, experience,
				fullName, githubLink, headline, linkedInId, nickname, phoneNumber, projectList, skillList, tagline);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminDetailsResponseDTO other = (AdminDetailsResponseDTO) obj;
		return Objects.equals(address, other.address) && Objects.equals(adminId, other.adminId) && age == other.age
				&& Objects.equals(bio, other.bio) && Objects.equals(certificateList, other.certificateList)
				&& Objects.equals(educationDetails, other.educationDetails) && Objects.equals(emailId, other.emailId)
				&& Objects.equals(experience, other.experience) && Objects.equals(fullName, other.fullName)
				&& Objects.equals(githubLink, other.githubLink) && Objects.equals(headline, other.headline)
				&& Objects.equals(linkedInId, other.linkedInId) && Objects.equals(nickname, other.nickname)
				&& Objects.equals(phoneNumber, other.phoneNumber) && Objects.equals(projectList, other.projectList)
				&& Objects.equals(skillList, other.skillList) && Objects.equals(tagline, other.tagline);
	}

	@Override
	public String toString() {
		return "AdminDetailsResponseDTO [adminId=" + adminId + ", bio=" + bio + ", headline=" + headline + ", tagline="
				+ tagline + ", nickname=" + nickname + ", fullName=" + fullName + ", age=" + age + ", skillList="
				+ skillList + ", projectList=" + projectList + ", address=" + address + ", emailId=" + emailId
				+ ", linkedInId=" + linkedInId + ", githubLink=" + githubLink + ", phoneNumber=" + phoneNumber
				+ ", educationDetails=" + educationDetails + ", certificateList=" + certificateList + ", experience="
				+ experience + "]";
	}
	
	
}
