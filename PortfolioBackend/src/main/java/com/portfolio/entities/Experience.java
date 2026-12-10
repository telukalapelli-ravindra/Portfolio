package com.portfolio.entities;

import java.time.LocalDate;
import java.util.Objects;


public class Experience {
 
	private int expId;
	private String companyName;
	private String role;
	private LocalDate joiningDate;
	private LocalDate endingDate;
	private boolean stillWorking;
	private String workDescription;
	
	public Experience() {
		
	}

	public Experience(int expId, String companyName, String role, LocalDate joiningDate, LocalDate endingDate,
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
		Experience other = (Experience) obj;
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
	
	public static class ExperienceBuilder{
		
		private int expId;
		private String companyName;
		private String role;
		private LocalDate joiningDate;
		private LocalDate endingDate;
		private boolean stillWorking;
		private String workDescription;
		
		public ExperienceBuilder expId(int expId) {
			this.expId=expId;
			return this;
		}
		
		public ExperienceBuilder companyName(String companyName) {
			this.companyName=companyName;
			return this;
		}
		
		public ExperienceBuilder role(String role) {
			this.role=role;
			return this;
		}
		
		public ExperienceBuilder joiningDate(LocalDate joiningDate) {
			this.joiningDate=joiningDate;
			return this;
		}
		
		public ExperienceBuilder endingDate(LocalDate endingDate) {
			this.endingDate=endingDate;
			return this;
		}
		
		public ExperienceBuilder stillWorking(boolean stillWorking) {
			this.stillWorking=stillWorking;
			return this;
		}
		
		public ExperienceBuilder workDescription(String workDescription) {
			this.workDescription=workDescription;
			return this;
		}
		
		public Experience build() {
			 return new Experience(expId,companyName, role,  joiningDate, endingDate,
						stillWorking,  workDescription);
		}
	}
	
	public static ExperienceBuilder builder() {
		return new ExperienceBuilder();
	}
	
}
