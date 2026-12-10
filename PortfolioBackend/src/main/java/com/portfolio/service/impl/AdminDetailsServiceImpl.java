package com.portfolio.service.impl;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.portfolio.builder.AdminDetailsBuilder;
import com.portfolio.builder.AdminDetailsDTOBuilder;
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
import com.portfolio.entities.AdminDetails;
import com.portfolio.entities.AdminSkills;
import com.portfolio.entities.Certifications;
import com.portfolio.entities.EducationDetails;
import com.portfolio.entities.Experience;
import com.portfolio.entities.Projects;
import com.portfolio.exception.NotFoundException;
import com.portfolio.repository.AdminDetailsRepository;
import com.portfolio.service.AdminDetailsService;

@Service
public class AdminDetailsServiceImpl implements AdminDetailsService {

	private static final Logger log = LoggerFactory.getLogger(AdminDetailsServiceImpl.class);

	@Autowired
	private AdminDetailsRepository adminDetailsRepository;

	@Override
	public ResponseEntity<AdminDetailsResponseDTO> addAdminDetails(AdminDetailsRequestDTO adminDetailsRequestDTO) {
		log.info("Adding admin details for fullName: {}", adminDetailsRequestDTO.getFullName());

		AdminDetails adminDetails = AdminDetailsBuilder
				.buildAdminDetailsFromAdminDetailsRequestDTO(adminDetailsRequestDTO);

		AdminDetails savedAdminDetails = adminDetailsRepository.save(adminDetails);
		log.info("Saved admin details with adminId: {}", savedAdminDetails.getAdminId());

		AdminDetailsResponseDTO adminDetailsResponseDTO = AdminDetailsDTOBuilder
				.buildAdminDetailsResponseDTOFromAdminDetails(savedAdminDetails);

		return new ResponseEntity<AdminDetailsResponseDTO>(adminDetailsResponseDTO, HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<AdminDetailsResponseDTO> getAdminDetailsById(String adminId) {
		log.info("Fetching admin details by adminId: {}", adminId);

		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin id not found"));

		AdminDetailsResponseDTO adminDetailsResponseDTO = AdminDetailsDTOBuilder
				.buildAdminDetailsResponseDTOFromAdminDetails(adminDetails);
		log.debug("Retrieved admin details for adminId: {}", adminId);

		return ResponseEntity.ok(adminDetailsResponseDTO);
	}

	@Override
	public ResponseEntity<AdminDetailsResponseDTO> getAdminDetailsByFullName(String fullName) {
		log.info("Fetching admin details by fullName: {}", fullName);

		AdminDetails adminDetails = adminDetailsRepository.findByFullName(fullName)
				.orElseThrow(() -> new NotFoundException("Name not found"));

		AdminDetailsResponseDTO adminDetailsResponseDTO = AdminDetailsDTOBuilder
				.buildAdminDetailsResponseDTOFromAdminDetails(adminDetails);
		log.debug("Retrieved admin details for fullName: {}", fullName);

		return ResponseEntity.ok(adminDetailsResponseDTO);
	}

	@Override
	public ResponseEntity<List<AdminSkillsDTO>> addSkill(String adminId, AdminSkillRequestDTO skillRequestDTO) {
		log.info("Adding skill '{}' for adminId: {}", skillRequestDTO.getSkillName(), adminId);

		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Id not found"));
		List<AdminSkills> skillList = adminDetails.getSkillList();

		AdminSkills adminSkill = AdminDetailsBuilder.buildAdminSkillFromAdminSkillRequestDTO(skillRequestDTO);
		adminSkill.setSkillId(skillList.size() + 1);
		skillList.add(adminSkill);
		AdminDetails updatedAdminDetails = adminDetailsRepository.save(adminDetails);
		List<AdminSkillsDTO> listOfSkills = updatedAdminDetails.getSkillList().stream().map(n -> {
			return AdminDetailsDTOBuilder.buildAdminSkillsResponseDTOFromAdminSkills(n);
		}).toList();
		log.info("Skill added successfully for adminId: {}, total skills: {}", adminId, listOfSkills.size());

		return new ResponseEntity<List<AdminSkillsDTO>>(listOfSkills, HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<List<AdminSkillsDTO>> updateSkills(String adminId,
			List<AdminSkillsDTO> listOfAdminSkills) {
		log.info("Updating skills list for adminId: {}", adminId);

		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found"));
		adminDetails.setSkillList(listOfAdminSkills.stream().map(n -> {
			return AdminDetailsBuilder.buildAdminSkillFromAdminSkillsDTO(n);
		}).toList());

		AdminDetails updatedAdminDetails = adminDetailsRepository.save(adminDetails);
		log.info("Skills updated successfully for adminId: {}", adminId);

		return ResponseEntity.ok(updatedAdminDetails.getSkillList().stream()
				.map(AdminDetailsDTOBuilder::buildAdminSkillsResponseDTOFromAdminSkills).toList());
	}

	@Override
	public ResponseEntity<String> removeSkill(String adminId, int skillId) {
		log.info("Removing skillId: {} for adminId: {}", skillId, adminId);

		int removeSkill = adminDetailsRepository.removeSkill(adminId, skillId);

		if (removeSkill == 0) {
			log.warn("No skill removed for adminId: {}, skillId: {}. Checking existence.", adminId, skillId);
			if (!adminDetailsRepository.existsById(adminId)) {
				throw new NotFoundException("AdminId is not found");
			}

			if (!adminDetailsRepository.existsSkill(adminId, skillId)) {
				throw new NotFoundException("Skill Id not Found");
			}
		}

		log.info("Skill with skillId: {} deleted for adminId: {}", skillId, adminId);
		return ResponseEntity.status(HttpStatus.OK)
				.body("Skill with skillId: " + skillId + ", is deleted");

	}

	@Override
	public ResponseEntity<AdminDetailsResponseDTO> updatePersonalDetails(String adminId,
			AdminPersonDetailsRequestDTO personalDetailsRequestDTO) {
		log.info("Updating personal details for adminId: {}", adminId);
		adminDetailsRepository.updatePersonalDetails(adminId, personalDetailsRequestDTO.getBio(),
				personalDetailsRequestDTO.getHeadline(),
				personalDetailsRequestDTO.getTagline(), personalDetailsRequestDTO.getNickname(),
				personalDetailsRequestDTO.getFullName(), personalDetailsRequestDTO.getAge(),
				personalDetailsRequestDTO.getAddress(), personalDetailsRequestDTO.getPhoneNumber());
		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin id nt found"));
		log.info("Personal details updated successfully for adminId: {}", adminId);

		return ResponseEntity.ok(AdminDetailsDTOBuilder.buildAdminDetailsResponseDTOFromAdminDetails(adminDetails));
	}

	@Override
	public ResponseEntity<AdminDetailsResponseDTO> updateSocialMediaLinks(String adminId,
			AdminSocialMediaLinksRequestDTO socialMediaRequestDTO) {
		log.info("Updating social media links for adminId: {}", adminId);
		int updatedCount = adminDetailsRepository.updateSocialMediaLinks(adminId, socialMediaRequestDTO.getEmailId(),
				socialMediaRequestDTO.getLinkedinId(), socialMediaRequestDTO.getGithubLink());

		if (updatedCount == 0) {
			log.warn("No social media links updated for adminId: {}. Checking existence.", adminId);
			if (!adminDetailsRepository.existsById(adminId))
				throw new NotFoundException("Admin Id not Found");
		}

		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin id nt found"));
		log.info("Social media links updated successfully for adminId: {}", adminId);
		return ResponseEntity.ok(AdminDetailsDTOBuilder.buildAdminDetailsResponseDTOFromAdminDetails(adminDetails));
	}

	@Override
	public ResponseEntity<List<CertificateDTO>> addCertificate(String adminId,
			CertificateRequestDTO certificateRequestDTO) {
		log.info("Adding certificate '{}' for adminId: {}", certificateRequestDTO.getName(), adminId);
		System.out.println(certificateRequestDTO);

		List<Certifications> onlyCertificates = adminDetailsRepository.findOnlyCertificates(adminId);
		int certificateId = onlyCertificates.isEmpty() ? 0 : onlyCertificates.getLast().getCertificateId() + 1;

		adminDetailsRepository.addCertificate(adminId, certificateRequestDTO.getName(), certificateRequestDTO.getUrl(),
				certificateRequestDTO.getIssuedBy(), certificateRequestDTO.getStartingDate(),
				certificateRequestDTO.getEndingDate(), certificateId);
		List<Certifications> certificates = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Id not Found")).getCertificates();
		log.info("Certificate added with certificateId: {} for adminId: {}", certificateId, adminId);
		return new ResponseEntity<>(certificates.stream().map(n -> {
			return AdminDetailsDTOBuilder.buildCertificateResponseDTOFromCertifications(n);
		}).toList(), HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<CertificateDTO> updateCertificateDetails(String adminId, int certificateId,
			CertificateRequestDTO certificateRequestDTO) {
		log.info("Updating certificateId: {} for adminId: {}", certificateId, adminId);
		adminDetailsRepository.updateCertificates(adminId, certificateId, certificateRequestDTO.getName(),
				certificateRequestDTO.getUrl(),
				certificateRequestDTO.getIssuedBy(), certificateRequestDTO.getStartingDate(),
				certificateRequestDTO.getEndingDate());

		CertificateDTO certificateDTO = adminDetailsRepository.findOnlyCertificates(adminId).stream().map(n -> {
			return AdminDetailsDTOBuilder.buildCertificateResponseDTOFromCertifications(n);
		}).filter(n -> n.getCertificateId() == certificateId).findFirst()
				.orElseThrow(() -> new NotFoundException("CertificateId not found"));
		log.info("Certificate updated successfully for certificateId: {}, adminId: {}", certificateId, adminId);

		return ResponseEntity.ok(certificateDTO);

	}

	@Override
	public ResponseEntity<String> deleteCertificate(String adminId, int certificateId) {
		log.info("Deleting certificateId: {} for adminId: {}", certificateId, adminId);
		adminDetailsRepository.deleteCertificate(adminId, certificateId);
		log.info("Certificate deleted successfully for certificateId: {}, adminId: {}", certificateId, adminId);

		return ResponseEntity.ok().body("Certificate with id: " + certificateId + ", is deleted");

	}

	@Override
	public ResponseEntity<List<EducationDetailsDTO>> addEducationDetails(String adminId,
			EducationDetailsRequestDTO educationDetailsRequestDTO) {
		log.info("Adding education details for adminId: {}", adminId);
		List<EducationDetails> educationDetailsList = adminDetailsRepository.getEducationDetailsList(adminId)
				.orElseThrow(() -> new NotFoundException("AdminId not Found"));
		int eduId = educationDetailsList.isEmpty() ? 1 : educationDetailsList.getLast().getId() + 1;

		adminDetailsRepository.addEducationDetails(adminId, eduId, educationDetailsRequestDTO.getDegree(),
				educationDetailsRequestDTO.getCollegeName(), educationDetailsRequestDTO.getFieldOfStudy(),
				educationDetailsRequestDTO.getJoiningDate(), educationDetailsRequestDTO.getEndingDate(),
				educationDetailsRequestDTO.getCgpa(), educationDetailsRequestDTO.getAddress());
		List<EducationDetailsDTO> list = adminDetailsRepository.getEducationDetailsList(adminId)
				.orElseThrow(() -> new NotFoundException("AdminId not Found")).stream().map(n -> {
					return AdminDetailsDTOBuilder.buildEducationDetailsResponseDTOFromEducationDetails(n);
				}).toList();
		log.info("Education details added with eduId: {} for adminId: {}", eduId, adminId);
		return new ResponseEntity<>(list, HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<EducationDetailsDTO> updateEducationDetails(String adminId, int eduId,
			EducationDetailsRequestDTO educationDetailsRequestDTO) {
		log.info("Updating education details eduId: {} for adminId: {}", eduId, adminId);
		adminDetailsRepository.updateEducationDetails(adminId, eduId, educationDetailsRequestDTO.getDegree(),
				educationDetailsRequestDTO.getCollegeName(), educationDetailsRequestDTO.getFieldOfStudy(),
				educationDetailsRequestDTO.getJoiningDate(), educationDetailsRequestDTO.getEndingDate(),
				educationDetailsRequestDTO.getCgpa(), educationDetailsRequestDTO.getAddress());
		EducationDetailsDTO educationDetailsDTO = adminDetailsRepository.getEducationDetailsList(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).stream().filter(n -> n.getId() == eduId)
				.map(AdminDetailsDTOBuilder::buildEducationDetailsResponseDTOFromEducationDetails)
				.findFirst().get();
		log.info("Education details updated successfully for eduId: {}, adminId: {}", eduId, adminId);
		return ResponseEntity.ok(educationDetailsDTO);
	}

	@Override
	public ResponseEntity<String> deleteEducationDetails(String adminId, int eduId) {
		log.info("Deleting education details eduId: {} for adminId: {}", eduId, adminId);
		adminDetailsRepository.deleteEducationDetails(adminId, eduId);
		log.info("Education details deleted successfully for eduId: {}, adminId: {}", eduId, adminId);
		return ResponseEntity.status(HttpStatus.OK)
				.body("Education Details with eduId: " + eduId + ", is sucessFully deleted");
	}

	@Override
	public ResponseEntity<List<ExperienceDTO>> addExperience(String adminId,
			ExperienceRequestDTO experienceRequestDTO) {
		log.info("Adding experience for company '{}' and adminId: {}", experienceRequestDTO.getCompanyName(), adminId);
		System.out.println(experienceRequestDTO);
		List<Experience> experienceList = adminDetailsRepository.getExperienceList(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found"));
		int expId = experienceList.isEmpty() ? 1 : experienceList.getLast().getExpId() + 1;
		adminDetailsRepository.addExperience(adminId, expId, experienceRequestDTO.getCompanyName(),
				experienceRequestDTO.getRole(), experienceRequestDTO.getJoiningDate(),
				experienceRequestDTO.getEndingDate(), experienceRequestDTO.isStillWorking(),
				experienceRequestDTO.getWorkDescription());
		List<ExperienceDTO> list = adminDetailsRepository.getExperienceList(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).stream()
				.map(AdminDetailsDTOBuilder::buildExperienceResponseDTOFromExperience).toList();

		System.out.println(list);
		log.info("Experience added with expId: {} for adminId: {}", expId, adminId);

		return new ResponseEntity<>(list, HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<ExperienceDTO> updateExperience(String adminId, int expId,
			ExperienceRequestDTO experienceRequestDTO) {
		log.info("Updating experience expId: {} for adminId: {}", expId, adminId);

		adminDetailsRepository.updateExperience(adminId, expId, experienceRequestDTO.getCompanyName(),
				experienceRequestDTO.getRole(), experienceRequestDTO.getJoiningDate(),
				experienceRequestDTO.getEndingDate(), experienceRequestDTO.isStillWorking(),
				experienceRequestDTO.getWorkDescription());

		ExperienceDTO experienceDTO = adminDetailsRepository.getExperienceList(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).stream()
				.filter(n -> n.getExpId() == expId)
				.map(AdminDetailsDTOBuilder::buildExperienceResponseDTOFromExperience)
				.findFirst()
				.get();
		log.info("Experience updated successfully for expId: {}, adminId: {}", expId, adminId);

		return ResponseEntity.ok(experienceDTO);

	}

	@Override
	public ResponseEntity<String> deleteExperience(String adminId, int expId) {
		log.info("Deleting experience expId: {} for adminId: {}", expId, adminId);

		adminDetailsRepository.deleteExperience(adminId, expId);
		log.info("Experience deleted successfully for expId: {}, adminId: {}", expId, adminId);
		return ResponseEntity.ok().body("Experience of expId: " + expId + ", is successfully deleted");
	}

	@Override
	public ResponseEntity<List<ProjectsDTO>> addProject(String adminId, ProjectsRequestDTO projectsRequestDTO) {
		log.info("Adding project '{}' for adminId: {}", projectsRequestDTO.getTitle(), adminId);
		Projects projectDetails = AdminDetailsBuilder.buildProjectsFromProjectsRequestDTO(projectsRequestDTO);
		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("AdminId not Found"));
		int projectId = adminDetails.getProjectList().isEmpty() ? 1
				: adminDetails.getProjectList().getLast().getProjectId() + 1;
		projectDetails.setProjectId(projectId);
		adminDetails.getProjectList().add(projectDetails);
		log.info("Project added with projectId: {} for adminId: {}", projectId, adminId);

		return new ResponseEntity<>(adminDetailsRepository.save(adminDetails).getProjectList().stream()
				.map(AdminDetailsDTOBuilder::buildProjectResponseDTOFromProjects).toList(), HttpStatus.CREATED);
	}

	@Override
	public ResponseEntity<ProjectsDTO> updateProject(String adminId, int projectId,
			ProjectsRequestDTO projectsRequestDTO) {
		log.info("Updating projectId: {} for adminId: {}", projectId, adminId);
		Projects projectDetails = AdminDetailsBuilder.buildProjectsFromProjectsRequestDTO(projectsRequestDTO);
		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found"));
		Projects project = adminDetails.getProjectList().stream().filter(n -> n.getProjectId() == projectId)
				.findFirst().orElseThrow(() -> new NotFoundException("Project id is not present"));
		project.setDescription(projectDetails.getDescription());
		project.setEndingDate(projectDetails.getEndingDate());
		project.setImageUrl(projectDetails.getImageUrl());
		project.setLiveUrl(projectDetails.getLiveUrl());
		project.setRole(projectDetails.getRole());
		project.setSourceCodeUrl(project.getSourceCodeUrl());
		project.setStartingDate(projectDetails.getStartingDate());
		project.setTechnologies(projectDetails.getTechnologies());
		project.setTitle(projectDetails.getTitle());

		Projects projects = adminDetailsRepository.save(adminDetails).getProjectList().stream()
				.filter(n -> n.getProjectId() == projectId).findFirst().get();
		log.info("Project updated successfully for projectId: {}, adminId: {}", projectId, adminId);
		return ResponseEntity.ok(AdminDetailsDTOBuilder.buildProjectResponseDTOFromProjects(projects));
	}

	@Override
	public ResponseEntity<String> deleteProject(String adminId, int projectId) {
		log.info("Deleting projectId: {} for adminId: {}", projectId, adminId);
		AdminDetails adminDetails = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found"));
		adminDetails.getProjectList().removeIf(m -> m.getProjectId() == projectId);
		adminDetailsRepository.save(adminDetails);
		log.info("Project deleted successfully for projectId: {}, adminId: {}", projectId, adminId);
		return ResponseEntity.status(HttpStatus.OK).body("Project is successFulyy deleted");
	}

	@Override
	public ResponseEntity<List<AdminSkillsDTO>> getSkills(String adminId) {
		log.info("Fetching skills for adminId: {}", adminId);
		List<AdminSkillsDTO> skillList = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("AdminId is not found")).getSkillList()
				.stream()
				.map(AdminDetailsDTOBuilder::buildAdminSkillsResponseDTOFromAdminSkills).toList();
		log.debug("Retrieved {} skills for adminId: {}", skillList.size(), adminId);
		return ResponseEntity.status(HttpStatus.OK).body(skillList);
	}

	@Override
	public ResponseEntity<APIResponseDTO<List<CertificateDTO>>> getAllCertificates(String adminId) {
		log.info("Fetching all certificates for adminId: {}", adminId);
		List<CertificateDTO> list = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).getCertificates()
				.stream()
				.map(AdminDetailsDTOBuilder::buildCertificateResponseDTOFromCertifications)
				.toList();
		log.debug("Retrieved {} certificates for adminId: {}", list.size(), adminId);
		return ResponseEntity.ok().body(new APIResponseDTO<>("Retrived Certificates Successfully", list));
	}

	@Override
	public ResponseEntity<APIResponseDTO<List<EducationDetailsDTO>>> getEducationDetails(String adminId) {
		log.info("Fetching education details for adminId: {}", adminId);
		List<EducationDetailsDTO> list = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).getEducationDetails()
				.stream().map(AdminDetailsDTOBuilder::buildEducationDetailsResponseDTOFromEducationDetails)
				.toList();
		log.debug("Retrieved {} education entries for adminId: {}", list.size(), adminId);
		return ResponseEntity.ok(new APIResponseDTO<>("Retrieved Education Details Succesfully", list));
	}

	@Override
	public ResponseEntity<APIResponseDTO<List<ExperienceDTO>>> getExperience(String adminId) {
		log.info("Fetching experience details for adminId: {}", adminId);
		List<ExperienceDTO> list = adminDetailsRepository.getExperienceList(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found"))
				.stream()
				.map(AdminDetailsDTOBuilder::buildExperienceResponseDTOFromExperience)
				.toList();
		log.debug("Retrieved {} experience entries for adminId: {}", list.size(), adminId);
		return ResponseEntity.ok(new APIResponseDTO<>("Experience Details retrieved successfully", list));
	}

	@Override
	public ResponseEntity<List<ProjectsDTO>> getAllProjects(String adminId) {
		log.info("Fetching all projects for adminId: {}", adminId);
		List<ProjectsDTO> list = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).getProjectList()
				.stream()
				.map(AdminDetailsDTOBuilder::buildProjectResponseDTOFromProjects)
				.toList();
		log.debug("Retrieved {} projects for adminId: {}", list.size(), adminId);
		return ResponseEntity.ok(list);
	}

	@Override
	public ResponseEntity<APIResponseDTO<ProjectsDTO>> getProjectByProjectId(String adminId, int projectId) {
		log.info("Fetching projectId: {} for adminId: {}", projectId, adminId);
		ProjectsDTO projectsDTO = adminDetailsRepository.findById(adminId)
				.orElseThrow(() -> new NotFoundException("Admin Id not Found")).getProjectList()
				.stream().filter(n -> n.getProjectId() == projectId)
				.map(AdminDetailsDTOBuilder::buildProjectResponseDTOFromProjects).findFirst().get();
		log.debug("Retrieved projectId: {} for adminId: {}", projectId, adminId);
		return ResponseEntity.ok(new APIResponseDTO<>("ProjectId is retievied Successfully", projectsDTO));
	}

}
