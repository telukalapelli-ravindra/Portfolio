package com.portfolio.builder;

import java.util.ArrayList;

import com.portfolio.dto.AdminDetailsRequestDTO;
import com.portfolio.dto.AdminSkillRequestDTO;
import com.portfolio.dto.AdminSkillsDTO;
import com.portfolio.dto.CertificateRequestDTO;
import com.portfolio.dto.EducationDetailsRequestDTO;
import com.portfolio.dto.ExperienceRequestDTO;
import com.portfolio.dto.ProjectsRequestDTO;
import com.portfolio.entities.AdminDetails;
import com.portfolio.entities.AdminSkills;
import com.portfolio.entities.Certifications;
import com.portfolio.entities.EducationDetails;
import com.portfolio.entities.Experience;
import com.portfolio.entities.Projects;

public class AdminDetailsBuilder {

	public static AdminDetails buildAdminDetailsFromAdminDetailsRequestDTO(AdminDetailsRequestDTO adminRequestDTO) {

		return AdminDetails.builder()
				.address(adminRequestDTO.getAddress())
				.age(adminRequestDTO.getAge())
				.bio(adminRequestDTO.getBio())
				.certificates(adminRequestDTO.getCertificates() == null ? new ArrayList<Certifications>()
						: adminRequestDTO.getCertificates().stream().map(n -> {
							Certifications certifications = buildCertificationFromCertificationRequestDTO(n);
							certifications.setCertificateId(adminRequestDTO.getCertificates().indexOf(n) + 1);
							return certifications;
						}).toList())
				.educationDetails(adminRequestDTO.getEducationDetails() == null ? new ArrayList<EducationDetails>()
						: adminRequestDTO.getEducationDetails().stream().map(n -> {
							EducationDetails educationDetails = buildEducationDetailsFromEducationDetailsRequestDTO(n);
							educationDetails.setId(adminRequestDTO.getEducationDetails().indexOf(n) + 1);
							return educationDetails;
						}).toList())
				.emailId(adminRequestDTO.getEmailId())
				.experience(adminRequestDTO.getExperience() == null ? new ArrayList<Experience>()
						: adminRequestDTO.getExperience().stream().map(n -> {
							Experience experience = buildExperienceFromExperienceRequestDTO(n);
							experience.setExpId(adminRequestDTO.getExperience().indexOf(n) + 1);
							return experience;
						}).toList())
				.fullName(adminRequestDTO.getFullName())
				.githubLink(adminRequestDTO.getGithubLink())
				.headline(adminRequestDTO.getHeadline())
				.linkedInId(adminRequestDTO.getLinkedInId())
				.nickname(adminRequestDTO.getNickname())
				.phoneNumber(adminRequestDTO.getPhoneNumber())
				.projectList(adminRequestDTO.getProjectList() == null ? new ArrayList<Projects>()
						: adminRequestDTO.getProjectList().stream().map(n -> {
							Projects projects = buildProjectsFromProjectsRequestDTO(n);
							projects.setProjectId(adminRequestDTO.getProjectList().indexOf(n) + 1);
							return projects;
						}).toList())
				.skillList(adminRequestDTO.getSkillList() == null ? new ArrayList<AdminSkills>()
						: adminRequestDTO.getSkillList().stream().map(n -> {
							AdminSkills adminSkill = buildAdminSkillFromAdminSkillRequestDTO(n);
							adminSkill.setSkillId(adminRequestDTO.getSkillList().indexOf(n) + 1);
							return adminSkill;
						}).toList())
				.tagline(adminRequestDTO.getTagline())
				.build();

	}

	public static Certifications buildCertificationFromCertificationRequestDTO(
			CertificateRequestDTO certificateRequestDTO) {

		return Certifications.builder()
				.endingDate(certificateRequestDTO.getEndingDate())
				.issuedBy(certificateRequestDTO.getIssuedBy())
				.name(certificateRequestDTO.getName())
				.startingDate(certificateRequestDTO.getStartingDate())
				.url(certificateRequestDTO.getUrl())
				.build();
	}

	public static EducationDetails buildEducationDetailsFromEducationDetailsRequestDTO(
			EducationDetailsRequestDTO educationRequestDTO) {

		return EducationDetails.builder()
				.address(educationRequestDTO.getAddress())
				.degree(educationRequestDTO.getDegree())
				.collegeName(educationRequestDTO.getCollegeName())
				.cgpa(educationRequestDTO.getCgpa())
				.endingDate(educationRequestDTO.getEndingDate())
				.fieldOfStudy(educationRequestDTO.getFieldOfStudy())
				.joiningDate(educationRequestDTO.getJoiningDate())
				.build();

	}

	public static Experience buildExperienceFromExperienceRequestDTO(ExperienceRequestDTO experienceRequestDTO) {

		return Experience.builder()
				.companyName(experienceRequestDTO.getCompanyName())
				.endingDate(experienceRequestDTO.getEndingDate())
				.joiningDate(experienceRequestDTO.getJoiningDate())
				.role(experienceRequestDTO.getRole())
				.stillWorking(experienceRequestDTO.isStillWorking())
				.workDescription(experienceRequestDTO.getWorkDescription())
				.build();
	}

	public static Projects buildProjectsFromProjectsRequestDTO(ProjectsRequestDTO projectRequestDTO) {

		return Projects.builder()
				.description(projectRequestDTO.getDescription())
				.endingDate(projectRequestDTO.getEndingDate())
				.imageUrl(projectRequestDTO.getImage())
				.liveUrl(projectRequestDTO.getLiveUrl())
				.role(projectRequestDTO.getRole())
				.sourceCodeUrl(projectRequestDTO.getSourceCodeUrl())
				.startingDate(projectRequestDTO.getStartingDate())
				.technologies(projectRequestDTO.getTechnologies())
				.title(projectRequestDTO.getTitle())
				.build();
	}

	public static AdminSkills buildAdminSkillFromAdminSkillRequestDTO(AdminSkillRequestDTO skillRequestDTO) {

		return new AdminSkills(skillRequestDTO.getSkillName(), skillRequestDTO.getLevel());
	}

	public static AdminSkills buildAdminSkillFromAdminSkillsDTO(AdminSkillsDTO adminSkillsDTO) {
		return new AdminSkills(adminSkillsDTO.getSkillId(), adminSkillsDTO.getSkillName(), adminSkillsDTO.getLevel());
	}
}
