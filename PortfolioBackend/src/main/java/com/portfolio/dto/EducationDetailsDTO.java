package com.portfolio.dto;

import java.time.LocalDate;
import java.util.Objects;

import lombok.Builder;

@Builder
public class EducationDetailsDTO {

	private int eduId;
	private String degree;
	private String collegeName;
	private String fieldOfStudy;
	private LocalDate joiningDate;
	private LocalDate endingDate;
	private float cgpa;
	private String address;
	
	public EducationDetailsDTO() {
		
	}

	public EducationDetailsDTO(int eduId, String degree, String collegeName, String fieldOfStudy,
			LocalDate joiningDate, LocalDate endingDate, float cgpa, String address) {
		super();
		this.eduId = eduId;
		this.degree = degree;
		this.collegeName = collegeName;
		this.fieldOfStudy = fieldOfStudy;
		this.joiningDate = joiningDate;
		this.endingDate = endingDate;
		this.cgpa = cgpa;
		this.address = address;
	}

	public int getEduId() {
		return eduId;
	}

	public void setEduId(int eduId) {
		this.eduId = eduId;
	}

	public String getDegree() {
		return degree;
	}

	public void setDegree(String degree) {
		this.degree = degree;
	}

	public String getCollegeName() {
		return collegeName;
	}

	public void setCollegeName(String collegeName) {
		this.collegeName = collegeName;
	}

	public String getFieldOfStudy() {
		return fieldOfStudy;
	}

	public void setFieldOfStudy(String fieldOfStudy) {
		this.fieldOfStudy = fieldOfStudy;
	}

	public LocalDate getJoiningDate() {
		return joiningDate;
	}

	public void setJoiningDate(LocalDate joiningDate) {
		this.joiningDate = joiningDate;
	}

	public LocalDate getEndingDate() {
		return endingDate;
	}

	public void setEndingDate(LocalDate endingDate) {
		this.endingDate = endingDate;
	}

	public float getCgpa() {
		return cgpa;
	}

	public void setCgpa(float cgpa) {
		this.cgpa = cgpa;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	@Override
	public int hashCode() {
		return Objects.hash(address, collegeName, cgpa, degree, eduId, endingDate, fieldOfStudy, joiningDate);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		EducationDetailsDTO other = (EducationDetailsDTO) obj;
		return Objects.equals(address, other.address) && Objects.equals(collegeName, other.collegeName)
				&& cgpa == other.cgpa && Objects.equals(degree, other.degree) && eduId == other.eduId
				&& Objects.equals(endingDate, other.endingDate) && Objects.equals(fieldOfStudy, other.fieldOfStudy)
				&& Objects.equals(joiningDate, other.joiningDate);
	}

	@Override
	public String toString() {
		return "EducationDetailsResponseDTO [eduId=" + eduId + ", degree=" + degree + ", collegeName=" + collegeName
				+ ", fieldOfStudy=" + fieldOfStudy + ", joiningDate=" + joiningDate + ", endingDate=" + endingDate
				+ ", cgpa=" + cgpa + ", address=" + address + "]";
	}
	
	
}
