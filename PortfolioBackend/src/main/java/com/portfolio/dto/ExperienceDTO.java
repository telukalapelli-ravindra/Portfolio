package com.portfolio.dto;

import java.time.LocalDate;
import java.util.Objects;

import lombok.Builder;

@Builder
public class ExperienceDTO {

	private int expId;
	private String companyName;
	private String role;
	private LocalDate joiningDate;
	private LocalDate endingDate;
	private boolean stillWorking;
	private String workDescription;
	
	public ExperienceDTO() {
		
	}

	public ExperienceDTO(int expId, String companyName, String role, LocalDate joiningDate, LocalDate endingDate,
			boolean stillWorking, String workDescription) {
		super();
		this.expId = expId;
		this.companyName = companyName;
		this.role = role;
		this.joiningDate = joiningDate;
		this.endingDate = endingDate;
		this.stillWorking = stillWorking;
		this.workDescription = workDescription;
	}

	public int getExpId() {
		return expId;
	}

	public void setExpId(int expId) {
		this.expId = expId;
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
		return Objects.hash(companyName, endingDate, expId, joiningDate, role, stillWorking, workDescription);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		ExperienceDTO other = (ExperienceDTO) obj;
		return Objects.equals(companyName, other.companyName) && Objects.equals(endingDate, other.endingDate)
				&& expId == other.expId && Objects.equals(joiningDate, other.joiningDate)
				&& Objects.equals(role, other.role) && stillWorking == other.stillWorking
				&& Objects.equals(workDescription, other.workDescription);
	}

	@Override
	public String toString() {
		return "Experience [expId=" + expId + ", companyName=" + companyName + ", role=" + role + ", joiningDate="
				+ joiningDate + ", endingDate=" + endingDate + ", stillWorking=" + stillWorking + ", workDescription="
				+ workDescription + "]";
	}
}
