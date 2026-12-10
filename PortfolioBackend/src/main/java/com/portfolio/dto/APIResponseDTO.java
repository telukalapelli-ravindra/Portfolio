package com.portfolio.dto;

import java.util.Objects;

public class APIResponseDTO<T> {

	private String message;
	private T data;
	
	public APIResponseDTO(){
		
	}

	public APIResponseDTO(String message, T data) {
		super();
		this.message = message;
		this.data = data;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public T getData() {
		return data;
	}

	public void setData(T data) {
		this.data = data;
	}

	@Override
	public int hashCode() {
		return Objects.hash(data, message);
	}

	@SuppressWarnings("unchecked")
	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		APIResponseDTO<T> other = (APIResponseDTO<T>) obj;
		return Objects.equals(data, other.data) && Objects.equals(message, other.message);
	}

	@Override
	public String toString() {
		return "APIResponseDTO [message=" + message + ", data=" + data + "]";
	}
	
	
}
