package com.portfolio.controller;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.dto.APIResponseDTO;
import com.portfolio.dto.AdminDetailsRequestDTO;
import com.portfolio.dto.AdminDetailsResponseDTO;
import com.portfolio.dto.AdminPersonDetailsRequestDTO;
import com.portfolio.dto.AdminSkillRequestDTO;
import com.portfolio.dto.AdminSkillsDTO;
import com.portfolio.dto.AdminSocialMediaLinksRequestDTO;
import com.portfolio.dto.CertificateDTO;
import com.portfolio.dto.CertificateRequestDTO;
import com.portfolio.dto.EducationDetailsDTO;
import com.portfolio.dto.EducationDetailsRequestDTO;
import com.portfolio.dto.ExperienceDTO;
import com.portfolio.dto.ExperienceRequestDTO;
import com.portfolio.dto.ProjectsDTO;
import com.portfolio.dto.ProjectsRequestDTO;
import com.portfolio.service.AdminDetailsService;

@RestController
@RequestMapping("/admin")
public class AdminDetailsController {

	private static final Logger log = LoggerFactory.getLogger(AdminDetailsController.class);

	private final AdminDetailsService adminService;

	public AdminDetailsController(AdminDetailsService adminService) {
		this.adminService = adminService;
	}

	@PostMapping
	public ResponseEntity<AdminDetailsResponseDTO> addAdminDetails(
			@RequestBody AdminDetailsRequestDTO adminDetailsRequestDTO) {
		log.info("POST /admin - Adding admin details for fullName: {}", adminDetailsRequestDTO.getFullName());
		return adminService.addAdminDetails(adminDetailsRequestDTO);
	}

	@GetMapping("/{id}")
	public ResponseEntity<AdminDetailsResponseDTO> getById(@PathVariable(name = "id") String adminId) {
		log.info("GET /admin/{} - Fetching admin details by id", adminId);
		return adminService.getAdminDetailsById(adminId);
	}

	@GetMapping("/name/{fullName}")
	public ResponseEntity<AdminDetailsResponseDTO> getByFullName(@PathVariable String fullName) {
		log.info("GET /admin/name/{} - Fetching admin details by fullName", fullName);
		return adminService.getAdminDetailsByFullName(fullName);
	}

	@GetMapping("/{id}/skills")
	public ResponseEntity<List<AdminSkillsDTO>> getSkills(@PathVariable String id) {
		log.info("GET /admin/{}/skills - Fetching skills", id);
		return adminService.getSkills(id);
	}

	@PostMapping("/{id}/skills")
	public ResponseEntity<List<AdminSkillsDTO>> addSkill(@PathVariable String id,
			@RequestBody AdminSkillRequestDTO skillRequestDTO) {
		log.info("POST /admin/{}/skills - Adding skill: {}", id, skillRequestDTO.getSkillName());
		return adminService.addSkill(id, skillRequestDTO);
	}

	@PutMapping("/{id}/skills")
	public ResponseEntity<List<AdminSkillsDTO>> updateSkills(@PathVariable String id,
			@RequestBody List<AdminSkillsDTO> listOfAdminSkills) {
		log.info("PUT /admin/{}/skills - Updating skills", id);
		return adminService.updateSkills(id, listOfAdminSkills);
	}

	@DeleteMapping("/{id}/skills/{skillId}")
	public void removeSkill(@PathVariable String id, @PathVariable int skillId) {
		log.info("DELETE /admin/{}/skills/{} - Removing skill", id, skillId);
		adminService.removeSkill(id, skillId);
	}

	@PatchMapping("/{id}/details")
	public ResponseEntity<AdminDetailsResponseDTO> updatePersonalDetails(@PathVariable String id,
			@RequestBody AdminPersonDetailsRequestDTO personalRequestDTO) {
		log.info("PATCH /admin/{}/details - Updating personal details", id);
		return adminService.updatePersonalDetails(id, personalRequestDTO);
	}

	@PatchMapping("/{id}/social-media")
	public ResponseEntity<AdminDetailsResponseDTO> updateSocialMediaLinks(@PathVariable String id,
			@RequestBody AdminSocialMediaLinksRequestDTO socialMediaRequestDTO) {
		log.info("PATCH /admin/{}/social-media - Updating social media links", id);
		return adminService.updateSocialMediaLinks(id, socialMediaRequestDTO);
	}

	@GetMapping("/{id}/certificates")
	public ResponseEntity<APIResponseDTO<List<CertificateDTO>>> getAllCertificates(@PathVariable String id) {
		log.info("GET /admin/{}/certificates - Fetching all certificates", id);
		return adminService.getAllCertificates(id);
	}

	@PostMapping("/{id}/certificates")
	public ResponseEntity<List<CertificateDTO>> addCertificate(@PathVariable String id,
			@RequestBody CertificateRequestDTO certificateRequestDTO) {
		log.info("POST /admin/{}/certificates - Adding certificate: {}", id, certificateRequestDTO.getName());
		System.out.println(certificateRequestDTO);
		return adminService.addCertificate(id, certificateRequestDTO);
	}

	@PutMapping("/{id}/certificates/{certificateId}")
	public ResponseEntity<CertificateDTO> updateCertificateDetails(@PathVariable String id,
			@PathVariable int certificateId, @RequestBody CertificateRequestDTO certificateRequestDTO) {
		log.info("PUT /admin/{}/certificates/{} - Updating certificate", id, certificateId);
		return adminService.updateCertificateDetails(id, certificateId, certificateRequestDTO);
	}

	@DeleteMapping("/{id}/certificates/{certificateId}")
	public ResponseEntity<String> deleteCertificate(@PathVariable String id, @PathVariable int certificateId) {
		log.info("DELETE /admin/{}/certificates/{} - Deleting certificate", id, certificateId);
		return adminService.deleteCertificate(id, certificateId);
	}

	@GetMapping("/{id}/education")
	public ResponseEntity<APIResponseDTO<List<EducationDetailsDTO>>> getAllEducationDetails(@PathVariable String id) {
		log.info("GET /admin/{}/education - Fetching education details", id);
		ResponseEntity<APIResponseDTO<List<EducationDetailsDTO>>> educationDetails = adminService
				.getEducationDetails(id);
		System.out.println(educationDetails);
		return educationDetails;
	}

	@PostMapping("/{id}/education")
	public ResponseEntity<List<EducationDetailsDTO>> addEducationDetails(@PathVariable String id,
			@RequestBody EducationDetailsRequestDTO educationDetailsRequestDTO) {
		log.info("POST /admin/{}/education - Adding education details", id);
		return adminService.addEducationDetails(id, educationDetailsRequestDTO);
	}

	@PutMapping("/{id}/education/{eduId}")
	public ResponseEntity<EducationDetailsDTO> updateEducationDetails(@PathVariable String id, @PathVariable int eduId,
			@RequestBody EducationDetailsRequestDTO educationDetailsRequestDTO) {
		log.info("PUT /admin/{}/education/{} - Updating education details", id, eduId);
		return adminService.updateEducationDetails(id, eduId, educationDetailsRequestDTO);
	}

	@DeleteMapping("/{id}/education/{eduId}")
	public ResponseEntity<String> deleteEducationDetails(@PathVariable String id, @PathVariable int eduId) {
		log.info("DELETE /admin/{}/education/{} - Deleting education details", id, eduId);
		return adminService.deleteEducationDetails(id, eduId);
	}

	@GetMapping("/{id}/experience")
	public ResponseEntity<APIResponseDTO<List<ExperienceDTO>>> getExperienceDetails(@PathVariable String id) {
		log.info("GET /admin/{}/experience - Fetching experience details", id);
		return adminService.getExperience(id);
	}

	@PostMapping("/{id}/experience")
	public ResponseEntity<List<ExperienceDTO>> addExperience(@PathVariable String id,
			@RequestBody ExperienceRequestDTO experienceRequestDTO) {
		log.info("POST /admin/{}/experience - Adding experience", id);
		ResponseEntity<List<ExperienceDTO>> experience = adminService.addExperience(id, experienceRequestDTO);
		System.out.println(experience);
		return experience;
	}

	@PutMapping("/{id}/experience/{expId}")
	public ResponseEntity<ExperienceDTO> updateExperience(@PathVariable String id, @PathVariable int expId,
			@RequestBody ExperienceRequestDTO experienceRequestDTO) {
		log.info("PUT /admin/{}/experience/{} - Updating experience", id, expId);
		return adminService.updateExperience(id, expId, experienceRequestDTO);
	}

	@DeleteMapping("/{id}/experience/{expId}")
	public ResponseEntity<String> deleteExperience(@PathVariable String id, @PathVariable int expId) {
		log.info("DELETE /admin/{}/experience/{} - Deleting experience", id, expId);
		return adminService.deleteExperience(id, expId);
	}

	@GetMapping("/{id}/projects")
	public ResponseEntity<List<ProjectsDTO>> getProjectList(@PathVariable String id) {
		log.info("GET /admin/{}/projects - Fetching all projects", id);
		return adminService.getAllProjects(id);
	}

	@GetMapping("/{id}/projects/{projectId}")
	public ResponseEntity<APIResponseDTO<ProjectsDTO>> getProjectByProjectId(@PathVariable String id,
			@PathVariable int projectId) {
		log.info("GET /admin/{}/projects/{} - Fetching project by projectId", id, projectId);
		return adminService.getProjectByProjectId(id, projectId);
	}

	@PostMapping("/{id}/projects")
	public ResponseEntity<List<ProjectsDTO>> addProject(@PathVariable String id,
			@RequestBody ProjectsRequestDTO projectsRequestDTO) {
		log.info("POST /admin/{}/projects - Adding project: {}", id, projectsRequestDTO.getTitle());
		return adminService.addProject(id, projectsRequestDTO);
	}

	@PutMapping("/{id}/projects/{projectId}")
	public ResponseEntity<ProjectsDTO> updateProject(@PathVariable String id, @PathVariable int projectId,
			@RequestBody ProjectsRequestDTO projectsRequestDTO) {
		log.info("PUT /admin/{}/projects/{} - Updating project", id, projectId);
		return adminService.updateProject(id, projectId, projectsRequestDTO);
	}

	@DeleteMapping("/{id}/projects/{projectId}")
	public ResponseEntity<String> deleteProject(@PathVariable String id, @PathVariable int projectId) {
		log.info("DELETE /admin/{}/projects/{} - Deleting project", id, projectId);
		ResponseEntity<String> deleteProject = adminService.deleteProject(id, projectId);
		return deleteProject;
	}
}
