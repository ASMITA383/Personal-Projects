package com.bezkoder.spring.datajpa.repository;

import java.util.Date;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bezkoder.spring.datajpa.model.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
	List<Employee> findByGender(String gender);
	List<Employee> findByState(String state);
	List<Employee> findByStatus(String status);
	List<Employee> findByDob(LocalDate dob);
	List<Employee> findByNameContaining(String name);
}