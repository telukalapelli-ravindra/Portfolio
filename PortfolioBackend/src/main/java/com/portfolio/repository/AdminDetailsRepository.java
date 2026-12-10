package com.portfolio.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.Aggregation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.Update;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.portfolio.entities.AdminDetails;
import com.portfolio.entities.Certifications;
import com.portfolio.entities.EducationDetails;
import com.portfolio.entities.Experience;

@Repository
public interface AdminDetailsRepository extends MongoRepository<AdminDetails, String> {

	public Optional<AdminDetails> findByFullName(String fullName);

	@Query("{_id:?0}")
	@Transactional
	@Update("{$pull:{skillList:{skillId:?1}}}")
	public int removeSkill(String adminId, int skillId);

	@Query("{_id:?0}")
	@Update("{$set:{bio:?1, headline:?2, tagline:?3, nickname:?4, fullName:?5, age:?6, address:?7, phoneNumber:?8}}")
	public int updatePersonalDetails(String adminId, String bio, String headline, String tagline, String nickname,
			String fullName, int age, String address, Long phoneNumber);

	@Query("{_id:?0}")
	@Update("{$set:{emailId:?1, linkedInId:?2, githubLink:?3}}")
	@Transactional
	public int updateSocialMediaLinks(String id, String emailId, String linkedinId, String githubLink);

	@Query("{_id:?0}")
	@Update("{$push:{certificates:{name:?1, url:?2, issuedBy:?3, startingDate:?4, endingDate:?5, certificateId:?6}}}")
	public int addCertificate(String adminId, String name, String url, String issuedBy, LocalDate startingDate,
			LocalDate endingDate, int certificateId);

	@Aggregation(pipeline = {
			"{$match:{_id:?0}}",
			"{$unwind:$certificates}",
			"{$replaceRoot:{newRoot:$certificates}}"
	})
	public List<Certifications> findOnlyCertificates(String adminId);

	@Query("{_id:?0,\"certificates.certificateId\": ?1}")
	@Update("{$set:{'certificates.$.name':?2, 'certificates.$.url':?3, 'certificates.$.issuedBy':?4, 'certificates.$.startingDate':?5,'certificates.$.endingDate':?6}}")
	public int updateCertificates(String adminId, int certificateId, String name, String url, String issuedBy,
			LocalDate startingDate, LocalDate endingDate);

	@Query("{_id:?0}")
	@Update("{$pull:{certificates:{certificateId:?1}}}")
	public int deleteCertificate(String adminId, int certificateId);

	@Aggregation(pipeline = {
			"{$match:{_id:?0}}",
			"{$unwind:$educationDetails}",
			"{$replaceRoot:{newRoot:$educationDetails}}"
	})
	public Optional<List<EducationDetails>> getEducationDetailsList(String adminId);

	@Aggregation(pipeline = {
			"{$match:{_id:?0}}",
			"{$unwind:$experience}",
			"{$replaceRoot:{newRoot:$experience}}"
	})
	public Optional<List<Experience>> getExperienceList(String adminId);

	@Query("{_id:?0}")
	@Update("{$push:{educationDetails:{id:?1, degree:?2, collegeName:?3, fieldOfStudy:?4, joiningDate:?5, endingDate:?6, cgpa:?7, address:?8}}}")
	public int addEducationDetails(String adminId, int id, String degree, String collegeName, String fieldOfStudy,
			LocalDate joiningDate, LocalDate endingDate, float cgpa, String address);

	@Query("{_id:?0, 'educationDetails.id':?1}")
	@Update("{$set:{'educationDetails.$.degree':?2, 'educationDetails.$.collegeName':?3, 'educationDetails.$.fieldOfStudy':?4, 'educationDetails.$.joiningDate':?5"
			+ "'educationDetails.$.endingDate':?6, 'educationDetails.$.cgpa':?7, 'educationDetails.$.address':?8}}")
	public int updateEducationDetails(String adminId, int id, String degree, String collegeName, String fieldOfStudy,
			LocalDate joiningDate, LocalDate endingDate, float cgpa, String address);

	@Query("{_id:?0}")
	@Update("{$pull:{educationDetails:{id:?1}}}")
	public int deleteEducationDetails(String adminId, int eduId);

	@Query("{_id:?0}")
	@Update("{$push:{experience:{id:?1, companyName:?2, role:?3, joiningDate:?4, endingDate:?5, stillWorking:?6, "
			+ "workDescription:?7}}}")
	public int addExperience(String adminId, int expId, String companyName, String role, LocalDate joiningDate,
			LocalDate endingDate, boolean stillWorking, String workDescription);

	@Query("{_id:?0, 'experience.expId':?1}")
	@Update("{$set:{'experience.$.companyName':?2, 'experience.$.role':?3, 'experience.$.joiningDate':?4, 'experience.$.endingDate':?5, "
			+ "'experience.$.stillworking':?6, 'experience.$.workDescription':?7}}")
	public int updateExperience(String adminId, int expId, String companyName, String role, LocalDate joiningDate,
			LocalDate endingDate, boolean stillWorking, String workDescription);

	@Query("{_id:?0}")
	@Update("{$pull:{experience:{expId:?1}}}")
	public int deleteExperience(String adminId, int expId);

	@Query(value = "{_id:?0, 'skillList.skillId':?1}", exists = true)
	public boolean existsSkill(String adminId, int skillId);

}
