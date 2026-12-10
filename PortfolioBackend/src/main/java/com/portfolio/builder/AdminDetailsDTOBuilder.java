package com.portfolio.builder;

import com.portfolio.dto.AdminDetailsResponseDTO;
import com.portfolio.dto.AdminSkillsDTO;
import com.portfolio.dto.CertificateDTO;
import com.portfolio.dto.EducationDetailsDTO;
import com.portfolio.dto.ExperienceDTO;
import com.portfolio.dto.ProjectsDTO;
import com.portfolio.entities.AdminDetails;
import com.portfolio.entities.AdminSkills;
import com.portfolio.entities.Certifications;
import com.portfolio.entities.EducationDetails;
import com.portfolio.entities.Experience;
import com.portfolio.entities.Projects;

public class AdminDetailsDTOBuilder {

	public static AdminDetailsResponseDTO buildAdminDetailsResponseDTOFromAdminDetails(AdminDetails adminDetails) {

		return AdminDetailsResponseDTO.builder()
				.address(adminDetails.getAddress())
				.adminId(adminDetails.getAdminId())
				.age(adminDetails.getAge())
				.bio(adminDetails.getBio())
				.certificateList(adminDetails.getCertificates() == null ? null
						: adminDetails.getCertificates().stream().map(n -> {
							return buildCertificateResponseDTOFromCertifications(n);
						}).toList())
				.educationDetails(adminDetails.getEducationDetails() == null ? null
						: adminDetails.getEducationDetails().stream().map(n -> {
							return buildEducationDetailsResponseDTOFromEducationDetails(n);
						}).toList())
				.emailId(adminDetails.getEmailId())
				.experience(adminDetails.getExperience() == null ? null
						: adminDetails.getExperience().stream().map(n -> {
							return buildExperienceResponseDTOFromExperience(n);
						}).toList())
				.fullName(adminDetails.getFullName())
				.githubLink(adminDetails.getGithubLink())
				.headline(adminDetails.getHeadline())
				.linkedInId(adminDetails.getLinkedInId())
				.nickname(adminDetails.getNickname())
				.phoneNumber(adminDetails.getPhoneNumber())
				.projectList(adminDetails.getProjectList() == null ? null
						: adminDetails.getProjectList().stream().map(n -> {
							return buildProjectResponseDTOFromProjects(n);
						}).toList())
				.skillList(adminDetails.getSkillList() == null ? null
						: adminDetails.getSkillList().stream().map(n -> {
							return buildAdminSkillsResponseDTOFromAdminSkills(n);
						}).toList())
				.tagline(adminDetails.getTagline())
				.build();
	}

	public static CertificateDTO buildCertificateResponseDTOFromCertifications(Certifications certifications) {

		return CertificateDTO.builder()
				.certificateId(certifications.getCertificateId())
				.endingDate(certifications.getEndingDate())
				.issuedBy(certifications.getIssuedBy())
				.name(certifications.getName())
				.startingDate(certifications.getStartingDate())
				.url(certifications.getUrl())
				.build();
	}

	public static EducationDetailsDTO buildEducationDetailsResponseDTOFromEducationDetails(
			EducationDetails educationDetails) {

		return EducationDetailsDTO.builder()
				.address(educationDetails.getAddress())
				.cgpa(educationDetails.getCgpa())
				.collegeName(educationDetails.getCollegeName())
				.degree(educationDetails.getDegree())
				.eduId(educationDetails.getId())
				.endingDate(educationDetails.getEndingDate())
				.fieldOfStudy(educationDetails.getFieldOfStudy())
				.joiningDate(educationDetails.getJoiningDate())
				.build();

	}

	public static ExperienceDTO buildExperienceResponseDTOFromExperience(Experience experience) {

		return ExperienceDTO.builder()
				.companyName(experience.getCompanyName())
				.endingDate(experience.getEndingDate())
				.expId(experience.getExpId())
				.joiningDate(experience.getJoiningDate())
				.role(experience.getRole())
				.stillWorking(experience.isStillWorking())
				.workDescription(experience.getWorkDescription())
				.build();
	}

	public static ProjectsDTO buildProjectResponseDTOFromProjects(Projects projects) {

		return ProjectsDTO.builder()
				.description(projects.getDescription())
				.endingDate(projects.getEndingDate())
				.image(projects.getImageUrl())
				.liveUrl(projects.getLiveUrl())
				.projectId(projects.getProjectId())
				.role(projects.getRole())
				.sourceCodeUrl(projects.getSourceCodeUrl())
				.startingDate(projects.getStartingDate())
				.technologies(projects.getTechnologies())
				.title(projects.getTitle())
				.build();
	}

	public static AdminSkillsDTO buildAdminSkillsResponseDTOFromAdminSkills(AdminSkills adminSkills) {

		return AdminSkillsDTO.builder()
				.level(adminSkills.getLevel())
				.skillId(adminSkills.getSkillId())
				.skillName(adminSkills.getSkillName())
				.build();
	}
}
