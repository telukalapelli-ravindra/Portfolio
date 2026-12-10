package com.portfolio.dto;

import java.time.LocalDate;
import java.util.Objects;

public class ExperienceRequestDTO {

	private String companyName;
	private String role;
	private LocalDate joiningDate;
	private LocalDate endingDate;
	private boolean stillWorking;
	private String workDescription;
	
	public ExperienceRequestDTO() {
		
	}

	public String getCompanyName() {
		return companyName;
	}

	public void setCompanyName(String companyName) {
		this.companyName = companyName;
	}

	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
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

	public boolean isStillWorking() {
		return stillWorking;
	}

	public void setStillWorking(boolean stillWorking) {
		this.stillWorking = stillWorking;
	}

	public String getWorkDescription() {
		return workDescription;
	}

	public void setWorkDescription(String workDescription) {
		this.workDescription = workDescription;
	}

	@Override
	public int hashCode() {
		return Objects.hash(companyName, endingDate, joiningDate, role, stillWorking, workDescription);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		ExperienceRequestDTO other = (ExperienceRequestDTO) obj;
		return Objects.equals(companyName, other.companyName) && Objects.equals(endingDate, other.endingDate)
				&& Objects.equals(joiningDate, other.joiningDate) && Objects.equals(role, other.role)
				&& stillWorking == other.stillWorking && Objects.equals(workDescription, other.workDescription);
	}

	@Override
	public String toString() {
		return "ExperienceRequestDTO [companyName=" + companyName + ", role=" + role + ", joiningDate=" + joiningDate
				+ ", endingDate=" + endingDate + ", stillWorking=" + stillWorking + ", workDescription="
				+ workDescription + "]";
	}
	
	
}
