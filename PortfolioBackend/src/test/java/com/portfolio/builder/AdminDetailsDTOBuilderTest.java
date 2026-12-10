package com.portfolio.builder;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDate;
import java.util.List;

import org.junit.jupiter.api.Test;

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

class AdminDetailsDTOBuilderTest {

	@Test
	void buildResponseDTO_withNullLists_returnsNullCollections() {
		AdminDetails entity = new AdminDetails();
		entity.setAdminId("admin-1");
		entity.setFullName("Ravindra");
		entity.setAddress("India");
		entity.setAge(25);
		entity.setBio("Bio");
		entity.setEmailId("a@b.com");
		entity.setGithubLink("gh");
		entity.setLinkedInId("li");
		entity.setNickname("Ravi");
		entity.setPhoneNumber(9999999999L);
		entity.setHeadline("Headline");
		entity.setTagline("Tagline");

		AdminDetailsResponseDTO dto = AdminDetailsDTOBuilder.buildAdminDetailsResponseDTOFromAdminDetails(entity);

		assertEquals("admin-1", dto.getAdminId());
		assertEquals("Ravindra", dto.getFullName());
		assertNull(dto.getCertificateList());
		assertNull(dto.getEducationDetails());
		assertNull(dto.getExperience());
		assertNull(dto.getProjectList());
		assertNull(dto.getSkillList());
	}

	@Test
	void buildResponseDTO_withPopulatedLists_mapsAllCollections() {
		Certifications cert = Certifications.builder()
				.certificateId(1).name("Java").issuedBy("Oracle")
				.url("url").startingDate(LocalDate.now()).endingDate(LocalDate.now()).build();
		EducationDetails edu = EducationDetails.builder()
				.id(1).degree("B.Tech").collegeName("Univ").fieldOfStudy("CS")
				.cgpa(9.0f).address("Hyd").joiningDate(LocalDate.now()).endingDate(LocalDate.now()).build();
		Experience exp = Experience.builder()
				.expId(1).companyName("Corp").role("Dev").stillWorking(true)
				.workDescription("Work").joiningDate(LocalDate.now()).endingDate(LocalDate.now()).build();
		Projects proj = Projects.builder()
				.projectId(1).title("Proj").role("Owner").description("Desc")
				.imageUrl("img").liveUrl("live").sourceCodeUrl("src")
				.technologies(List.of("Java")).startingDate(LocalDate.now()).endingDate(LocalDate.now()).build();
		AdminSkills skill = new AdminSkills(1, "Spring", 90);

		AdminDetails entity = new AdminDetails(
				"admin-1", "Bio", "Headline", "Tagline", "Ravi", "Ravindra", 25,
				List.of(skill), List.of(proj), "India", "a@b.com", "li", "gh",
				12345L, List.of(edu), List.of(cert), List.of(exp));

		AdminDetailsResponseDTO dto = AdminDetailsDTOBuilder.buildAdminDetailsResponseDTOFromAdminDetails(entity);

		assertEquals(1, dto.getCertificateList().size());
		assertEquals(1, dto.getEducationDetails().size());
		assertEquals(1, dto.getExperience().size());
		assertEquals(1, dto.getProjectList().size());
		assertEquals(1, dto.getSkillList().size());
	}

	@Test
	void buildIndividualDTOs_mapFieldsCorrectly() {
		CertificateDTO certDto = AdminDetailsDTOBuilder.buildCertificateResponseDTOFromCertifications(
				Certifications.builder().certificateId(2).name("AWS").build());
		assertEquals(2, certDto.getCertificateId());
		assertEquals("AWS", certDto.getName());

		EducationDetailsDTO eduDto = AdminDetailsDTOBuilder.buildEducationDetailsResponseDTOFromEducationDetails(
				EducationDetails.builder().id(3).degree("BS").build());
		assertEquals(3, eduDto.getEduId());
		assertEquals("BS", eduDto.getDegree());

		ExperienceDTO expDto = AdminDetailsDTOBuilder.buildExperienceResponseDTOFromExperience(
				Experience.builder().expId(4).companyName("Co").build());
		assertEquals(4, expDto.getExpId());
		assertEquals("Co", expDto.getCompanyName());

		ProjectsDTO projDto = AdminDetailsDTOBuilder.buildProjectResponseDTOFromProjects(
				Projects.builder().projectId(5).title("Site").build());
		assertEquals(5, projDto.getProjectId());
		assertEquals("Site", projDto.getTitle());

		AdminSkillsDTO skillDto = AdminDetailsDTOBuilder.buildAdminSkillsResponseDTOFromAdminSkills(
				new AdminSkills(6, "MongoDB", 85));
		assertEquals(6, skillDto.getSkillId());
		assertEquals("MongoDB", skillDto.getSkillName());
		assertEquals(85, skillDto.getLevel());
	}
}
