package com.portfolio.builder;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDate;
import java.util.List;

import org.junit.jupiter.api.Test;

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

class AdminDetailsBuilderTest {

	@Test
	void buildAdminDetailsFromRequestDTO_withNullLists_returnsEmptyCollections() {
		AdminDetailsRequestDTO req = new AdminDetailsRequestDTO();
		req.setAddress("Hyderabad");
		req.setAge(25);
		req.setBio("Developer");
		req.setEmailId("test@example.com");
		req.setFullName("Ravindra");
		req.setGithubLink("https://github.com/test");
		req.setHeadline("Java Dev");
		req.setLinkedInId("https://linkedin.com/in/test");
		req.setNickname("Ravi");
		req.setPhoneNumber(9876543210L);
		req.setTagline("Code with passion");

		AdminDetails result = AdminDetailsBuilder.buildAdminDetailsFromAdminDetailsRequestDTO(req);

		assertNotNull(result);
		assertEquals("Ravindra", result.getFullName());
		assertEquals("Hyderabad", result.getAddress());
		assertEquals(25, result.getAge());
		assertTrue(result.getCertificates().isEmpty());
		assertTrue(result.getEducationDetails().isEmpty());
		assertTrue(result.getExperience().isEmpty());
		assertTrue(result.getProjectList().isEmpty());
		assertTrue(result.getSkillList().isEmpty());
	}

	@Test
	void buildAdminDetailsFromRequestDTO_withPopulatedLists_mapsAllItemsWithIds() {
		CertificateRequestDTO cert = new CertificateRequestDTO();
		cert.setName("AWS Certified");
		cert.setIssuedBy("Amazon");
		cert.setUrl("https://aws.amazon.com");
		cert.setStartingDate(LocalDate.of(2023, 1, 1));
		cert.setEndingDate(LocalDate.of(2026, 1, 1));

		EducationDetailsRequestDTO edu = new EducationDetailsRequestDTO();
		edu.setDegree("B.Tech");
		edu.setCollegeName("JNTU");
		edu.setFieldOfStudy("CSE");
		edu.setCgpa(8.5f);
		edu.setAddress("India");
		edu.setJoiningDate(LocalDate.of(2019, 8, 1));
		edu.setEndingDate(LocalDate.of(2023, 5, 1));

		ExperienceRequestDTO exp = new ExperienceRequestDTO();
		exp.setCompanyName("TechCorp");
		exp.setRole("Backend Dev");
		exp.setStillWorking(true);
		exp.setWorkDescription("Built APIs");
		exp.setJoiningDate(LocalDate.of(2023, 6, 1));

		ProjectsRequestDTO proj = new ProjectsRequestDTO();
		proj.setTitle("Portfolio");
		proj.setRole("Lead");
		proj.setDescription("3D Portfolio");
		proj.setTechnologies(List.of("Java", "Spring Boot"));
		proj.setLiveUrl("https://live.com");
		proj.setSourceCodeUrl("https://github.com");
		proj.setImage("img.png");
		proj.setStartingDate(LocalDate.of(2024, 1, 1));
		proj.setEndingDate(LocalDate.of(2024, 2, 1));

		AdminSkillRequestDTO skill = new AdminSkillRequestDTO("Java", 95);

		AdminDetailsRequestDTO req = new AdminDetailsRequestDTO(
				"Bio", "Headline", "Tagline", "Ravi", "Ravindra", 25,
				List.of(skill), List.of(proj), "India", "a@b.com",
				"in/ravi", "gh/ravi", 1234567890L,
				List.of(edu), List.of(cert), List.of(exp));

		AdminDetails result = AdminDetailsBuilder.buildAdminDetailsFromAdminDetailsRequestDTO(req);

		assertEquals(1, result.getCertificates().size());
		assertEquals(1, result.getCertificates().get(0).getCertificateId());
		assertEquals(1, result.getEducationDetails().size());
		assertEquals(1, result.getEducationDetails().get(0).getId());
		assertEquals(1, result.getExperience().size());
		assertEquals(1, result.getExperience().get(0).getExpId());
		assertEquals(1, result.getProjectList().size());
		assertEquals(1, result.getProjectList().get(0).getProjectId());
		assertEquals(1, result.getSkillList().size());
		assertEquals(1, result.getSkillList().get(0).getSkillId());
	}

	@Test
	void buildIndividualEntities_mapFieldsCorrectly() {
		CertificateRequestDTO certReq = new CertificateRequestDTO();
		certReq.setName("Spring");
		Certifications cert = AdminDetailsBuilder.buildCertificationFromCertificationRequestDTO(certReq);
		assertEquals("Spring", cert.getName());

		EducationDetailsRequestDTO eduReq = new EducationDetailsRequestDTO();
		eduReq.setDegree("M.Tech");
		EducationDetails edu = AdminDetailsBuilder.buildEducationDetailsFromEducationDetailsRequestDTO(eduReq);
		assertEquals("M.Tech", edu.getDegree());

		ExperienceRequestDTO expReq = new ExperienceRequestDTO();
		expReq.setCompanyName("Acme");
		Experience exp = AdminDetailsBuilder.buildExperienceFromExperienceRequestDTO(expReq);
		assertEquals("Acme", exp.getCompanyName());

		ProjectsRequestDTO projReq = new ProjectsRequestDTO();
		projReq.setTitle("App");
		Projects proj = AdminDetailsBuilder.buildProjectsFromProjectsRequestDTO(projReq);
		assertEquals("App", proj.getTitle());

		AdminSkills skill1 = AdminDetailsBuilder.buildAdminSkillFromAdminSkillRequestDTO(new AdminSkillRequestDTO("Docker", 80));
		assertEquals("Docker", skill1.getSkillName());
		assertEquals(80, skill1.getLevel());

		AdminSkills skill2 = AdminDetailsBuilder.buildAdminSkillFromAdminSkillsDTO(new AdminSkillsDTO(3, "K8s", 75));
		assertEquals(3, skill2.getSkillId());
		assertEquals("K8s", skill2.getSkillName());
		assertEquals(75, skill2.getLevel());
	}
}
