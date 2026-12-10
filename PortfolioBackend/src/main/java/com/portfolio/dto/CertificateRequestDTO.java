package com.portfolio.dto;

import java.time.LocalDate;
import java.util.Objects;

public class CertificateRequestDTO {

	private String name;
	private String url;
	private String issuedBy;
	private LocalDate startingDate;
	private LocalDate endingDate;
	
	public CertificateRequestDTO() {
		
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	public String getIssuedBy() {
		return issuedBy;
	}

	public void setIssuedBy(String issuedBy) {
		this.issuedBy = issuedBy;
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

	@Override
	public int hashCode() {
		return Objects.hash(endingDate, issuedBy, name, startingDate, url);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		CertificateRequestDTO other = (CertificateRequestDTO) obj;
		return Objects.equals(endingDate, other.endingDate) && Objects.equals(issuedBy, other.issuedBy)
				&& Objects.equals(name, other.name) && Objects.equals(startingDate, other.startingDate)
				&& Objects.equals(url, other.url);
	}

	@Override
	public String toString() {
		return "CertificateRequestDTO [name=" + name + ", url=" + url + ", issuedBy=" + issuedBy + ", startingDate="
				+ startingDate + ", endingDate=" + endingDate + "]";
	}
	
	
}
