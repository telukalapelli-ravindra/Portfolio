package com.portfolio.entities;

import java.time.LocalDate;
import java.util.Objects;


public class EducationDetails {

	private int id;
	private String degree;
	private String collegeName;
	private String fieldOfStudy;
	private LocalDate joiningDate;
	private LocalDate endingDate;
	private float cgpa;
	private String address;
	
	public EducationDetails() {
		
	}

        

	public EducationDetails(int id, String degree, String collegeName, String fieldOfStudy, LocalDate joiningDate,
			LocalDate endingDate, float cgpa, String address) {
		super();
		this.id = id;
		this.degree = degree;
		this.collegeName = collegeName;
		this.fieldOfStudy = fieldOfStudy;
		this.joiningDate = joiningDate;
		this.endingDate = endingDate;
		this.cgpa = cgpa;
		this.address = address;
	}



	public String getFieldOfStudy() {
		return fieldOfStudy;
	}



	public void setFieldOfStudy(String fieldOfStudy) {
		this.fieldOfStudy = fieldOfStudy;
	}



	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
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
		return Objects.hash(address, collegeName, cgpa, degree, endingDate, fieldOfStudy, id, joiningDate);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		EducationDetails other = (EducationDetails) obj;
		return Objects.equals(address, other.address) && Objects.equals(collegeName, other.collegeName)
				&& cgpa == other.cgpa && Objects.equals(degree, other.degree)
				&& Objects.equals(endingDate, other.endingDate) && Objects.equals(fieldOfStudy, other.fieldOfStudy)
				&& id == other.id && Objects.equals(joiningDate, other.joiningDate);
	}

	@Override
	public String toString() {
		return "EducationDetails [id=" + id + ", degree=" + degree + ", collegeName=" + collegeName + ", fieldOfStudy="
				+ fieldOfStudy + ", joiningDate=" + joiningDate + ", endingDate=" + endingDate + ", cgpa=" + cgpa
				+ ", address=" + address + "]";
	}
	
	public static class EducationDetailsBuilder{
		private int id;
		private String degree;
		private String collegeName;
		private String fieldOfStudy;
		private LocalDate joiningDate;
		private LocalDate endingDate;
		private float cgpa;
		private String address;
		
		public EducationDetailsBuilder id(int id) {
			this.id=id;
			return this;
		}
		
		public EducationDetailsBuilder degree(String degree) {
			this.degree=degree;
			return this;
		}
		
		public EducationDetailsBuilder collegeName(String collegeName) {
			this.collegeName=collegeName;
			return this;
		}
		
		public EducationDetailsBuilder fieldOfStudy(String fieldOfStudy) {
			this.fieldOfStudy=fieldOfStudy;
			return this;
		}
		
		public EducationDetailsBuilder joiningDate(LocalDate joiningDate) {
			this.joiningDate=joiningDate;
			return this;
		}
		
		public EducationDetailsBuilder endingDate(LocalDate endingDate) {
			this.endingDate=endingDate;
			return this;
		}
		
		public EducationDetailsBuilder cgpa(float cgpa) {
			this.cgpa=cgpa;
			return this;
		}
		
		public EducationDetailsBuilder address(String address) {
			this.address=address;
			return this;
		}
		
		public EducationDetails build() {
			return new EducationDetails(id,degree,collegeName,fieldOfStudy, joiningDate,
					endingDate,cgpa,address);
		}
	}
	
	public static EducationDetailsBuilder builder() {
		return new EducationDetailsBuilder();
	}
}
