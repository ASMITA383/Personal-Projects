package com.bezkoder.spring.datajpa.model;

import java.util.Date;
import java.time.LocalDate;

import jakarta.persistence.*;

@Entity
@Table(name = "Employees")
public class Employee {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private long id;

	@Column(name = "name")
	private String name;
	
	@Column(name = "gender")
	private String gender;

	@Column(name = "dob")
	private LocalDate dob;
	
	@Column(name = "state")
	private String state;
	
	@Column(name = "status")
	private String status;


	public Employee() {

	}

	public Employee(String name, String gender, LocalDate dob, String state, String status) {
		this.name = name;
		this.gender = gender;
		this.dob = dob;
		this.state = state;
		this.status = status;
		
	}

	public long getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}
	
	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public LocalDate getDob() {
		return dob;
	}

	public void setDob(LocalDate dob) {
		this.dob = dob;
	}
	
	public String getState() {
		return state;
	}

	public void setState(String state) {
		this.state = state;
	}
	
	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}


	@Override
	public String toString() {
		return "Tutorial [id=" + id + ", name=" + name + ", gender=" + gender + ", dob=" + dob + ", state=" + state + ", status=" + status + "]";
	}

}

