package com.portfolio.dto;

import java.util.List;
import java.util.Objects;

public class AdminDetailsRequestDTO {
 
	private String bio;
	private String headline;
	private String tagline;
	private String nickname;
	private String fullName;
	private int age;
	private List<AdminSkillRequestDTO> skillList;
	private List<ProjectsRequestDTO> projectList;
	private String address;
	private String emailId;
	private String linkedInId;
	private String githubLink;
	private Long phoneNumber;
	private List<EducationDetailsRequestDTO> educationDetails;
	private List<CertificateRequestDTO> certificates;
	private List<ExperienceRequestDTO> experience;
	
	public AdminDetailsRequestDTO() {
		
	}

	public AdminDetailsRequestDTO(String bio, String headline, String tagline, String nickname, String fullName,
			int age, List<AdminSkillRequestDTO> skillList, List<ProjectsRequestDTO> projectList, String address,
			String emailId, String linkedInId, String githubLink, Long phoneNumber,
			List<EducationDetailsRequestDTO> educationDetails, List<CertificateRequestDTO> certificates,
			List<ExperienceRequestDTO> experience) {
		super();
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
		this.certificates = certificates;
		this.experience = experience;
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

	public List<AdminSkillRequestDTO> getSkillList() {
		return skillList;
	}

	public void setSkillList(List<AdminSkillRequestDTO> skillList) {
		this.skillList = skillList;
	}

	public List<ProjectsRequestDTO> getProjectList() {
		return projectList;
	}

	public void setProjectList(List<ProjectsRequestDTO> projectList) {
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

	public List<EducationDetailsRequestDTO> getEducationDetails() {
		return educationDetails;
	}

	public void setEducationDetails(List<EducationDetailsRequestDTO> educationDetails) {
		this.educationDetails = educationDetails;
	}

	public List<CertificateRequestDTO> getCertificates() {
		return certificates;
	}

	public void setCertificates(List<CertificateRequestDTO> certificates) {
		this.certificates = certificates;
	}

	public List<ExperienceRequestDTO> getExperience() {
		return experience;
	}

	public void setExperience(List<ExperienceRequestDTO> experience) {
		this.experience = experience;
	}

	@Override
	public int hashCode() {
		return Objects.hash(address, age, bio, certificates, educationDetails, emailId, experience, fullName,
				githubLink, headline, linkedInId, nickname, phoneNumber, projectList, skillList, tagline);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminDetailsRequestDTO other = (AdminDetailsRequestDTO) obj;
		return Objects.equals(address, other.address) && age == other.age && Objects.equals(bio, other.bio)
				&& Objects.equals(certificates, other.certificates)
				&& Objects.equals(educationDetails, other.educationDetails) && Objects.equals(emailId, other.emailId)
				&& Objects.equals(experience, other.experience) && Objects.equals(fullName, other.fullName)
				&& Objects.equals(githubLink, other.githubLink) && Objects.equals(headline, other.headline)
				&& Objects.equals(linkedInId, other.linkedInId) && Objects.equals(nickname, other.nickname)
				&& Objects.equals(phoneNumber, other.phoneNumber) && Objects.equals(projectList, other.projectList)
				&& Objects.equals(skillList, other.skillList) && Objects.equals(tagline, other.tagline);
	}

	@Override
	public String toString() {
		return "AdminDetailsRequestDTO [bio=" + bio + ", headline=" + headline + ", tagline=" + tagline + ", nickname="
				+ nickname + ", fullName=" + fullName + ", age=" + age + ", skillList=" + skillList + ", projectList="
				+ projectList + ", address=" + address + ", emailId=" + emailId + ", linkedInId=" + linkedInId
				+ ", githubLink=" + githubLink + ", phoneNumber=" + phoneNumber + ", educationDetails="
				+ educationDetails + ", certificates=" + certificates + ", experience=" + experience + "]";
	}
	
}
