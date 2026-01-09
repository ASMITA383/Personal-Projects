package com.bezkoder.spring.datajpa.model;

import java.util.Date;
import java.time.LocalDate;

import jakarta.persistence.*;

@Entity
@Table(name = "Applicants")
public class Applicant {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private long id;

	@Column(name = "aurn")
	private String aurn;
	
	@Column(name = "passportno")
	private String passportno;
	
	@Column(name = "firstname")
	private String firstname;
	
	@Column(name = "lastname")
	private String lastname;

	@Column(name = "dob")
	private LocalDate dob;

	@Column(name = "gender")
	private String gender;
	
	@Column(name = "country")
	private String country;
	
	

	public Applicant() {

	}

	public Applicant(String aurn, String passportno, String firstname, String lastname, LocalDate dob, String gender, String country) {
		this.aurn = aurn;
		this.passportno = passportno;
		this.firstname = firstname;
		this.lastname = lastname;
		this.dob = dob;
		this.gender = gender;
		this.country = country;
	}

	public long getId() {
		return id;
	}

	public String getAurn() {
		return aurn;
	}

	public void setAurn(String aurn) {
		this.aurn = aurn;
	}
	
	public String getPassportno() {
		return passportno;
	}

	public void setPassportno(String passportno) {
		this.passportno = passportno;
	}
	
	public String getFirstname() {
		return firstname;
	}

	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}
	
	public String getLastname() {
		return lastname;
	}

	public void setLastname(String lastname) {
		this.lastname = lastname;
	}
	
	

	public LocalDate getDob() {
		return dob;
	}

	public void setDob(LocalDate dob) {
		this.dob = dob;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}
	
	public String getCountry() {
		return country;
	}

	public void setCountry(String country) {
		this.country = country;
	}

	@Override
	public String toString() {
		return "Tutorial [id=" + id + ", aurn=" + aurn + ", passportno=" + passportno + ", firstname=" + firstname + ", lastname=" + lastname + ", dob=" + dob + ", gender=" + gender + ", country=" + country + "]";
	}

}

