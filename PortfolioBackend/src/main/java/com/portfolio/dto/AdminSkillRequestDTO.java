package com.portfolio.dto;

import java.util.Objects;

public class AdminSkillRequestDTO {
	
	private String skillName;
	private int level;
	
	public AdminSkillRequestDTO() {
		
	}

	public AdminSkillRequestDTO(String skillName, int level) {
		super();
		this.skillName = skillName;
		this.level = level;
	}

	public String getSkillName() {
		return skillName;
	}

	public void setSkillName(String skillName) {
		this.skillName = skillName;
	}

	public int getLevel() {
		return level;
	}

	public void setLevel(int level) {
		this.level = level;
	}

	@Override
	public int hashCode() {
		return Objects.hash(level, skillName);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminSkillRequestDTO other = (AdminSkillRequestDTO) obj;
		return level == other.level && Objects.equals(skillName, other.skillName);
	}

	@Override
	public String toString() {
		return "AdminSkillRequestDTO [skillName=" + skillName + ", level=" + level + "]";
	}
	
	

}
