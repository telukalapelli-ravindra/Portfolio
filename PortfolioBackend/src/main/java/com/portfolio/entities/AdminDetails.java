package com.portfolio.entities;

import java.util.List;
import java.util.Objects;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "AdminDetails")
public class AdminDetails {

    @Id
	private String adminId;
    private String bio;
    private String headline;
    private String tagline;
	private String nickname;
	private String fullName;
	private int age;
	private List<AdminSkills> skillList;
	private List<Projects> projectList;
	private String address;
	private String emailId;
	private String linkedInId;
	private String githubLink;
	private long phoneNumber;
	private List<EducationDetails> educationDetails;
	private List<Certifications> certificates;
	private List<Experience> experience;
	
	
	public AdminDetails() {
		
	}


	public AdminDetails(String adminId, String bio, String headline, String tagline, String nickname, String fullName,
			int age, List<AdminSkills> skillList, List<Projects> projectList, String address, String emailId,
			String linkedInId, String githubLink, Long phoneNumber, List<EducationDetails> educationDetails,
			List<Certifications> certificates, List<Experience> experience) {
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
		this.certificates = certificates;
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


	public List<AdminSkills> getSkillList() {
		return skillList;
	}


	public void setSkillList(List<AdminSkills> skillList) {
		this.skillList = skillList;
	}


	public List<Projects> getProjectList() {
		return projectList;
	}


	public void setProjectList(List<Projects> projectList) {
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


	public List<EducationDetails> getEducationDetails() {
		return educationDetails;
	}


	public void setEducationDetails(List<EducationDetails> educationDetails) {
		this.educationDetails = educationDetails;
	}


	public List<Certifications> getCertificates() {
		return certificates;
	}


	public void setCertificates(List<Certifications> certificates) {
		this.certificates = certificates;
	}


	public List<Experience> getExperience() {
		return experience;
	}


	public void setExperience(List<Experience> experience) {
		this.experience = experience;
	}


	@Override
	public int hashCode() {
		return Objects.hash(address, adminId, age, bio, certificates, educationDetails, emailId, experience, fullName,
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
		AdminDetails other = (AdminDetails) obj;
		return Objects.equals(address, other.address) && Objects.equals(adminId, other.adminId) && age == other.age
				&& Objects.equals(bio, other.bio) && Objects.equals(certificates, other.certificates)
				&& Objects.equals(educationDetails, other.educationDetails) && Objects.equals(emailId, other.emailId)
				&& Objects.equals(experience, other.experience) && Objects.equals(fullName, other.fullName)
				&& Objects.equals(githubLink, other.githubLink) && Objects.equals(headline, other.headline)
				&& Objects.equals(linkedInId, other.linkedInId) && Objects.equals(nickname, other.nickname)
				&& phoneNumber == other.phoneNumber && Objects.equals(projectList, other.projectList)
				&& Objects.equals(skillList, other.skillList) && Objects.equals(tagline, other.tagline);
	}


	@Override
	public String toString() {
		return "AdminDetails [adminId=" + adminId + ", bio=" + bio + ", headline=" + headline + ", tagline=" + tagline
				+ ", nickname=" + nickname + ", fullName=" + fullName + ", age=" + age + ", skillList=" + skillList
				+ ", projects=" + projectList + ", address=" + address + ", emailId=" + emailId + ", linkedInId="
				+ linkedInId + ", githubLink=" + githubLink + ", phoneNumber=" + phoneNumber + ", educationDetails="
				+ educationDetails + ", certificates=" + certificates + ", experience=" + experience + "]";
	}
	
	
	public static class AdminDetailsBuilder{
		
		private String adminId;
	    private String bio;
	    private String headline;
	    private String tagline;
		private String nickname;
		private String fullName;
		private int age;
		private List<AdminSkills> skillList;
		private List<Projects> projectList;
		private String address;
		private String emailId;
		private String linkedInId;
		private String githubLink;
		private Long phoneNumber;
		private List<EducationDetails> educationDetails;
		private List<Certifications> certificates;
		private List<Experience> experience;
		
		
		public AdminDetailsBuilder adminId(String adminId) {
			this.adminId=adminId;
			return this;
		}
		
		public AdminDetailsBuilder bio(String bio) {
			this.bio=bio;
			return this;
		}
		
		public AdminDetailsBuilder headline(String headLine) {
			this.headline=headLine;
			return this;
		}
		
		public AdminDetailsBuilder tagline(String tagline) {
			this.tagline=tagline;
			return this;
		}
		
		public AdminDetailsBuilder nickname(String nickname) {
			this.nickname=nickname;
			return this;
		}
		
		public AdminDetailsBuilder fullName(String fullName) {
			this.fullName=fullName;
			return this;
		}
		
		public AdminDetailsBuilder age(int age) {
			this.age=age;
			return this;
		}
		
		public AdminDetailsBuilder skillList(List<AdminSkills> skillList) {
			this.skillList=skillList;
			return this;
		}
		
		public AdminDetailsBuilder projectList(List<Projects> projectList) {
			this.projectList=projectList;
			return this;
		}
		
		public AdminDetailsBuilder address(String address) {
			this.address=address;
			return this;
		}
		
		public AdminDetailsBuilder emailId(String emailId) {
			this.emailId=emailId;
			return this;
		}
		
		public AdminDetailsBuilder linkedInId(String linkedInId) {
			this.linkedInId=linkedInId;
			return this;
		}
		
		public AdminDetailsBuilder githubLink(String githubLink) {
			this.githubLink=githubLink;
			return this;
		}
		
		public AdminDetailsBuilder phoneNumber(long phoneNumber) {
			this.phoneNumber=phoneNumber;
			return this;
		}
		
		public AdminDetailsBuilder educationDetails(List<EducationDetails> educationDetails) {
			this.educationDetails=educationDetails;
			return this;
		}
		
		public AdminDetailsBuilder certificates(List<Certifications> certificates) {
			this.certificates=certificates;
			return this;
		}
		
		public AdminDetailsBuilder experience(List<Experience> experience) {
			this.experience=experience;
			return this;
		}
		
		public AdminDetails build() {
			return new AdminDetails(adminId,bio,headline,tagline,nickname,fullName,
					age,skillList,projectList,address, emailId,
					 linkedInId, githubLink,phoneNumber,educationDetails,
					certificates,experience);
		}
	}
	
	
	public static AdminDetailsBuilder builder() {
		return new AdminDetailsBuilder();
	}
	
	
}
