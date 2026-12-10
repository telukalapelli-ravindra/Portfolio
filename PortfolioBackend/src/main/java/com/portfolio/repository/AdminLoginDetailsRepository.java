package com.portfolio.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.portfolio.entities.AdminLoginDetails;


@Repository
public interface AdminLoginDetailsRepository extends MongoRepository<AdminLoginDetails, String>{

	public Optional<AdminLoginDetails> findByUsername(String username);
}
