package com.bezkoder.spring.datajpa.repository;

import java.util.Date;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bezkoder.spring.datajpa.model.Applicant;

public interface ApplicantRepository extends JpaRepository<Applicant, Long> {
	List<Applicant> findByAurn(String aurn);
	List<Applicant> findByPassportno(String passportno);
	List<Applicant> findByFirstname(String firstname);
	List<Applicant>findByLastname(String lastname);
	List<Applicant> findByDob(LocalDate dob);
	List<Applicant> findByGender(String gender);
	List<Applicant> findByCountry(String country);
	
}