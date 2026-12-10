package com.portfolio.dto;

import java.util.Objects;

import lombok.Builder;


@Builder
public class AdminSkillsDTO {

	private int skillId;
	private String skillName;
	private int level;
	
	public AdminSkillsDTO() {
		
	}

	public AdminSkillsDTO(int skillId, String skillName, int level) {
		super();
		this.skillId = skillId;
		this.skillName = skillName;
		this.level = level;
	}

	public int getSkillId() {
		return skillId;
	}

	public void setSkillId(int skillId) {
		this.skillId = skillId;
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
		return Objects.hash(level, skillId, skillName);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AdminSkillsDTO other = (AdminSkillsDTO) obj;
		return level == other.level && skillId == other.skillId && Objects.equals(skillName, other.skillName);
	}

	@Override
	public String toString() {
		return "AdminSkillsResponseDTO [skillId=" + skillId + ", skillName=" + skillName + ", level=" + level + "]";
	}
	
	
}
