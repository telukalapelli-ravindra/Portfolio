package com.portfolio.entities;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;


public class Projects {

	private int projectId;
	private String liveUrl;
	private String title;
	private String role;
	private LocalDate startingDate;
	private LocalDate endingDate;
	private List<String> technologies;
	private String description;
	private String imageUrl;
	private String sourceCodeUrl;
	
	public Projects() {
		
	}

	

	public Projects(int projectId, String liveUrl, String title, String role, LocalDate startingDate,
			LocalDate endingDate, List<String> technologies, String description, String imageUrl, String sourceCodeUrl) {
		super();
		this.projectId = projectId;
		this.liveUrl = liveUrl;
		this.title = title;
		this.role = role;
		this.startingDate = startingDate;
		this.endingDate = endingDate;
		this.technologies = technologies;
		this.description = description;
		this.imageUrl = imageUrl;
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

	public List<String> getTechnologies() {
		return technologies;
	}

	public void setTechnologies(List<String> technologies) {
		this.technologies = technologies;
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



	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}

	public String getSourceCodeUrl() {
		return sourceCodeUrl;
	}

	public void setSourceCodeUrl(String sourceCodeUrl) {
		this.sourceCodeUrl = sourceCodeUrl;
	}

	@Override
	public int hashCode() {
		return Objects.hash(description, endingDate, imageUrl, liveUrl, projectId, role, sourceCodeUrl, startingDate,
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
		Projects other = (Projects) obj;
		return Objects.equals(description, other.description) && Objects.equals(endingDate, other.endingDate)
				&& Objects.equals(imageUrl, other.imageUrl) && Objects.equals(liveUrl, other.liveUrl)
				&& projectId == other.projectId && Objects.equals(role, other.role)
				&& Objects.equals(sourceCodeUrl, other.sourceCodeUrl)
				&& Objects.equals(startingDate, other.startingDate) && Objects.equals(technologies, other.technologies)
				&& Objects.equals(title, other.title);
	}

	@Override
	public String toString() {
		return "Projects [projectId=" + projectId + ", liveUrl=" + liveUrl + ", title=" + title + ", role=" + role
				+ ", startingDate=" + startingDate + ", endingDate=" + endingDate + ", technologies=" + technologies
				+ ", description=" + description + ", imageUrl=" + imageUrl + ", sourceCodeUrl=" + sourceCodeUrl + "]";
	}

    public static class ProjectsBuilder{
    	
    	private int projectId;
    	private String liveUrl;
    	private String title;
    	private String role;
    	private LocalDate startingDate;
    	private LocalDate endingDate;
    	private List<String> technologies;
    	private String description;
    	private String imageUrl;
    	private String sourceCodeUrl;
    	
    	public ProjectsBuilder projectId(int projectId) {
    		this.projectId=projectId;
    		return this;
    	}
    	
    	public ProjectsBuilder liveUrl(String liveUrl) {
    		this.liveUrl=liveUrl;
    		return this;
    	}
    	
    	public ProjectsBuilder title(String title) {
    		this.title=title;
    		return this;
    	}
    	
    	public ProjectsBuilder role(String role) {
    		this.role=role;
    		return this;
    	}
    	
    	public ProjectsBuilder startingDate(LocalDate startingDate) {
    		this.startingDate=startingDate;
    		return this;
    	}
    	
    	public ProjectsBuilder endingDate(LocalDate endingDate) {
    		this.endingDate=endingDate;
    		return this;
    	}
    	
    	public ProjectsBuilder technologies(List<String> technologies) {
    		this.technologies=technologies;
    		return this;
    	}
    	
    	public ProjectsBuilder description(String description) {
    		this.description=description;
    		return this;
    	}
    	
    	public ProjectsBuilder imageUrl(String imageUrl) {
    		this.imageUrl=imageUrl;
    		return this;
    	}
    	
    	public ProjectsBuilder sourceCodeUrl(String sourceCodeUrl) {
    		this.sourceCodeUrl=sourceCodeUrl;
    		return this;
    	}
    	
    	public Projects build() {
    		return new Projects( projectId,liveUrl,title,role, startingDate,
    				endingDate,technologies,description,imageUrl,sourceCodeUrl);
    			
    	}
    	
    }
    
    
    public static ProjectsBuilder builder() {
    	return new ProjectsBuilder();
    }
	
	
}
