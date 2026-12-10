package com.portfolio.dto;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;

import lombok.Builder;

@Builder
public class ProjectsDTO {

	private int projectId;
	private String liveUrl;
	private String title;
	private String role;
	private LocalDate startingDate;
	private LocalDate endingDate;
	private List<String> technologies;
	private String description;
	private String image;
	private String sourceCodeUrl;
	
	public ProjectsDTO() {
		
	}

	public ProjectsDTO(int projectId, String liveUrl, String title, String role, LocalDate startingDate,
			LocalDate endingDate, List<String> technologies, String description, String image, String sourceCodeUrl) {
		super();
		this.projectId = projectId;
		this.liveUrl = liveUrl;
		this.title = title;
		this.role = role;
		this.startingDate = startingDate;
		this.endingDate = endingDate;
		this.technologies = technologies;
		this.description = description;
		this.image = image;
		this.sourceCodeUrl = sourceCodeUrl;
	}

	public int getProjectId() {
		return projectId;
	}

	public void setProjectId(int projectId) {
		this.projectId = projectId;
	}

	public String getLiveUrl() {
		return liveUrl;
	}

	public void setLiveUrl(String liveUrl) {
		this.liveUrl = liveUrl;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
	}

	public LocalDate getStartingDate() {
		return startingDate;
	}

	public void setStartingDate(LocalDate startingDate) {
		this.startingDate = startingDate;
	}

	public LocalDate getEndingDate() {
		return endingDate;
	}

	public void setEndingDate(LocalDate endingDate) {
		this.endingDate = endingDate;
	}

	public List<String> getTechnologies() {
		return technologies;
	}

	public void setTechnologies(List<String> technologies) {
		this.technologies = technologies;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getImage() {
		return image;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public String getSourceCodeUrl() {
		return sourceCodeUrl;
	}

	public void setSourceCodeUrl(String sourceCodeUrl) {
		this.sourceCodeUrl = sourceCodeUrl;
	}

	@Override
	public int hashCode() {
		return Objects.hash(description, endingDate, image, liveUrl, projectId, role, sourceCodeUrl, startingDate,
				technologies, title);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		ProjectsDTO other = (ProjectsDTO) obj;
		return Objects.equals(description, other.description) && Objects.equals(endingDate, other.endingDate)
				&& Objects.equals(image, other.image) && Objects.equals(liveUrl, other.liveUrl)
				&& projectId == other.projectId && Objects.equals(role, other.role)
				&& Objects.equals(sourceCodeUrl, other.sourceCodeUrl)
				&& Objects.equals(startingDate, other.startingDate) && Objects.equals(technologies, other.technologies)
				&& Objects.equals(title, other.title);
	}

	@Override
	public String toString() {
		return "ProjectsResponseDTO [projectId=" + projectId + ", liveUrl=" + liveUrl + ", title=" + title + ", role="
				+ role + ", startingDate=" + startingDate + ", endingDate=" + endingDate + ", technologies="
				+ technologies + ", description=" + description + ", image=" + image + ", sourceCodeUrl="
				+ sourceCodeUrl + "]";
	}
	
	
}
