package com.portfolio.service;

import java.util.List;

import org.springframework.http.ResponseEntity;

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

public interface AdminDetailsService {

	public ResponseEntity<AdminDetailsResponseDTO> addAdminDetails(AdminDetailsRequestDTO adminDetailsRequestDTO);
	public ResponseEntity<AdminDetailsResponseDTO> getAdminDetailsById(String adminId);
	public ResponseEntity<AdminDetailsResponseDTO> getAdminDetailsByFullName(String fullName);
	public ResponseEntity<List<AdminSkillsDTO>> getSkills(String adminId);
	public ResponseEntity<List<AdminSkillsDTO>> addSkill(String adminId, AdminSkillRequestDTO skillRequestDTO);
	public ResponseEntity<List<AdminSkillsDTO>> updateSkills(String adminId, List<AdminSkillsDTO> listOfAdminSkills);
	public ResponseEntity<String> removeSkill(String adminId, int skillId);
	public ResponseEntity<AdminDetailsResponseDTO> updatePersonalDetails(String adminId, AdminPersonDetailsRequestDTO personalDetailsRequestDTO);
	public ResponseEntity<AdminDetailsResponseDTO> updateSocialMediaLinks(String adminId, AdminSocialMediaLinksRequestDTO socialMediaRequestDTO);
	public ResponseEntity<APIResponseDTO<List<CertificateDTO>>> getAllCertificates(String adminId);
	public ResponseEntity<List<CertificateDTO>> addCertificate(String adminId, CertificateRequestDTO certificateRequestDTO);
	public ResponseEntity<CertificateDTO> updateCertificateDetails(String adminId, int certificateId, CertificateRequestDTO certificateRequestDTO);
	public ResponseEntity<String> deleteCertificate(String adminId, int certificateId);
	public ResponseEntity<APIResponseDTO<List<EducationDetailsDTO>>> getEducationDetails(String adminId);
	public ResponseEntity<List<EducationDetailsDTO>> addEducationDetails(String adminId, EducationDetailsRequestDTO educationDetailsRequestDTO);
	public ResponseEntity<EducationDetailsDTO> updateEducationDetails(String adminId, int eduId, EducationDetailsRequestDTO educationDetailsRequestDTO);
	public ResponseEntity<String> deleteEducationDetails(String adminId, int eduId);
	public ResponseEntity<APIResponseDTO<List<ExperienceDTO>>> getExperience(String adminId);
	public ResponseEntity<List<ExperienceDTO>> addExperience(String adminId, ExperienceRequestDTO experienceRequestDTO);
	public ResponseEntity<ExperienceDTO> updateExperience(String adminId, int expId, ExperienceRequestDTO experienceRequestDTO);
	public ResponseEntity<String> deleteExperience(String adminId, int expId);
	public ResponseEntity<List<ProjectsDTO>> getAllProjects(String adminId);
	public ResponseEntity<APIResponseDTO<ProjectsDTO>> getProjectByProjectId(String adminId, int projectId);
	public ResponseEntity<List<ProjectsDTO>> addProject(String adminId, ProjectsRequestDTO projectsRequestDTO);
	public ResponseEntity<ProjectsDTO> updateProject(String adminId, int projectId, ProjectsRequestDTO projectsRequestDTO);
	public ResponseEntity<String> deleteProject(String adminId, int projectId);
}
