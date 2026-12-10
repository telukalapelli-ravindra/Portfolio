package com.portfolio.entities;

import java.time.LocalDate;
import java.util.Objects;


public class Certifications {

	private int certificateId;
	private String name;
	private String url;
	private String issuedBy;
	private LocalDate startingDate;
	private LocalDate endingDate;
	
	public Certifications() {
		
	}

	public Certifications(int certificateId, String name, String url, String issuedBy, LocalDate startingDate,
			LocalDate endingDate) {
		super();
		this.certificateId = certificateId;
		this.name = name;
		this.url = url;
		this.issuedBy = issuedBy;
		this.startingDate = startingDate;
		this.endingDate = endingDate;
	}

	public int getCertificateId() {
		return certificateId;
	}

	public void setCertificateId(int certificateId) {
		this.certificateId = certificateId;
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
		return Objects.hash(certificateId, endingDate, issuedBy, name, startingDate, url);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		Certifications other = (Certifications) obj;
		return certificateId == other.certificateId && Objects.equals(endingDate, other.endingDate)
				&& Objects.equals(issuedBy, other.issuedBy) && Objects.equals(name, other.name)
				&& Objects.equals(startingDate, other.startingDate) && Objects.equals(url, other.url);
	}

	@Override
	public String toString() {
		return "Certifications [certificateId=" + certificateId + ", name=" + name + ", url=" + url + ", issuedBy="
				+ issuedBy + ", startingDate=" + startingDate + ", endingDate=" + endingDate + "]";
	}
	
	public static class CertificationsBuilder{
		
		private int certificateId;
		private String name;
		private String url;
		private String issuedBy;
		private LocalDate startingDate;
		private LocalDate endingDate;
		
		public CertificationsBuilder certificateId(int certificateId) {
			this.certificateId=certificateId;
			return this;
		}
		
		public CertificationsBuilder name(String name) {
			this.name=name;
			return this;
		}
		
		public CertificationsBuilder url(String url) {
			this.url=url;
			return this;
		}
		
		public CertificationsBuilder issuedBy(String issuedBy) {
			this.issuedBy=issuedBy;
			return this;
		}
		
		public CertificationsBuilder startingDate(LocalDate startingDate) {
			this.startingDate=startingDate;
			return this;
		}
		
		public CertificationsBuilder endingDate(LocalDate endingDate) {
			this.endingDate=endingDate;
			return this;
		}
		
		public Certifications build() {
			return new Certifications(certificateId,name,url,issuedBy,startingDate,
					endingDate);
		}
	}
	
	public static CertificationsBuilder builder() {
		return new CertificationsBuilder();
	}
	
}
