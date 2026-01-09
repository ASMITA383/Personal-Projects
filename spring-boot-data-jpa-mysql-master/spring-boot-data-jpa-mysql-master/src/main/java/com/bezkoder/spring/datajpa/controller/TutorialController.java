package com.bezkoder.spring.datajpa.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bezkoder.spring.datajpa.model.Employee;
import com.bezkoder.spring.datajpa.model.Tutorial;
import com.bezkoder.spring.datajpa.model.Applicant;
import com.bezkoder.spring.datajpa.repository.TutorialRepository;
import com.bezkoder.spring.datajpa.repository.EmployeeRepository;
import com.bezkoder.spring.datajpa.repository.ApplicantRepository;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class TutorialController {

	@Autowired
	TutorialRepository tutorialRepository;

	@Autowired
	EmployeeRepository employeeRepository;
	
	@Autowired
	ApplicantRepository applicantRepository;

	@GetMapping("/tutorials")
	public ResponseEntity<List<Tutorial>> getAllTutorials(@RequestParam(required = false) String title) {
		try {
			List<Tutorial> tutorials = new ArrayList<Tutorial>();
			System.out.println("Msg Received");

			if (title == null)
				tutorialRepository.findAll().forEach(tutorials::add);
			else
				tutorialRepository.findByTitleContaining(title).forEach(tutorials::add);

			if (tutorials.isEmpty()) {
				return new ResponseEntity<>(HttpStatus.NO_CONTENT);
			}

			return new ResponseEntity<>(tutorials, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping("/applicants/{id}")
	public ResponseEntity<Tutorial> getTutorialById(@PathVariable("id") long id) {
		Optional<Tutorial> tutorialData = tutorialRepository.findById(id);

		if (tutorialData.isPresent()) {
			return new ResponseEntity<>(tutorialData.get(), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

	@PostMapping("/tutorials")
	public ResponseEntity<Tutorial> createTutorial(@RequestBody Tutorial tutorial) {
		try {
			System.out.println("msg received for post"+ tutorial);
			Tutorial _tutorial = tutorialRepository
					.save(new Tutorial(tutorial.getTitle(), tutorial.getDescription(), false));
			return new ResponseEntity<>(_tutorial, HttpStatus.CREATED);
		} 
		
		catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/tutorials/{id}")
	public ResponseEntity<Tutorial> updateTutorial(@PathVariable("id") long id, @RequestBody Tutorial tutorial) {
		Optional<Tutorial> tutorialData = tutorialRepository.findById(id);

		if (tutorialData.isPresent()) {
			Tutorial _tutorial = tutorialData.get();
			_tutorial.setTitle(tutorial.getTitle());
			_tutorial.setDescription(tutorial.getDescription());
			_tutorial.setPublished(tutorial.isPublished());
			return new ResponseEntity<>(tutorialRepository.save(_tutorial), HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

	@DeleteMapping("/tutorials/{id}")
	public ResponseEntity<HttpStatus> deleteTutorial(@PathVariable("id") long id) {
		try {
			tutorialRepository.deleteById(id);
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@DeleteMapping("/tutorials")
	public ResponseEntity<HttpStatus> deleteAllTutorials() {
		try {
			tutorialRepository.deleteAll();
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}

	}

	@GetMapping("/tutorials/published")
	public ResponseEntity<List<Tutorial>> findByPublished() {
		try {
			List<Tutorial> tutorials = tutorialRepository.findByPublished(true);

			if (tutorials.isEmpty()) {
				return new ResponseEntity<>(HttpStatus.NO_CONTENT);
			}
			return new ResponseEntity<>(tutorials, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	@PostMapping("/employees")
	public ResponseEntity<Employee> createEmployee(@RequestBody Employee employee) {
		try {
			System.out.println("msg received for post"+ employee);
			Employee _employee = employeeRepository.save(new Employee(employee.getName(), employee.getGender(), employee.getDob(), employee.getState(), employee.getStatus()));
			return new ResponseEntity<>(_employee, HttpStatus.CREATED);
		} 
		
		catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}



@GetMapping("/employees")
public ResponseEntity<List<Employee>> getAllEmployees(@RequestParam(required = false) String name) {
	try {
		List<Employee> employees = new ArrayList<Employee>();
		System.out.println("Msg Received");

		if (name == null)
			employeeRepository.findAll().forEach(employees::add);
		else
			employeeRepository.findByNameContaining(name).forEach(employees::add);

		if (employees.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}

		return new ResponseEntity<>(employees, HttpStatus.OK);
	} catch (Exception e) {
		return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}

@DeleteMapping("/employees")
public ResponseEntity<HttpStatus> deleteAllEmployees() {
	try {
		employeeRepository.deleteAll();
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	} catch (Exception e) {
		return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
	}

}

@PutMapping("/employees/{id}")
public ResponseEntity<Employee> updateEmployee(@PathVariable("id") long id, @RequestBody Employee employee) {
	Optional<Employee> employeeData = employeeRepository.findById(id);

	if (employeeData.isPresent()) {
		Employee _employee = employeeData.get();
		_employee.setName(employee.getName());
		_employee.setGender(employee.getGender());
		_employee.setDob(employee.getDob());
		_employee.setState(employee.getState());
		_employee.setStatus(employee.getStatus());
		return new ResponseEntity<>(employeeRepository.save(_employee), HttpStatus.OK);
	} else {
		return new ResponseEntity<>(HttpStatus.NOT_FOUND);
	}
}


@DeleteMapping("/employees/{id}")
public ResponseEntity<HttpStatus> deleteEmployee(@PathVariable("id") long id) {
	try {
		employeeRepository.deleteById(id);
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	} catch (Exception e) {
		return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
	}
}

@GetMapping("/employees/{id}")
public ResponseEntity<Employee> getEmployeeById(@PathVariable("id") long id) {
	Optional<Employee> employeeData = employeeRepository.findById(id);

	if (employeeData.isPresent()) {
		return new ResponseEntity<>(employeeData.get(), HttpStatus.OK);
	} else {
		return new ResponseEntity<>(HttpStatus.NOT_FOUND);
	}
}

//@GetMapping("/applicants")
//public ResponseEntity<List<Applicant>> getAllApplicants(@RequestParam(required = false) String aurn) {
//	try {
//		List<Applicant> applicants = new ArrayList<Applicant>();
//		System.out.println("Msg Received");
//
//		if (aurn == null)
//			applicantRepository.findAll().forEach(applicants::add);
//		else
//			applicantRepository.findByAurnContaining(aurn).forEach(applicants::add);
//
//		if (applicants.isEmpty()) {
//			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
//		}
//
//		return new ResponseEntity<>(applicants, HttpStatus.OK);
//	} catch (Exception e) {
//		return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
//	}
//}

//@GetMapping("/applicants/{id}")
//public ResponseEntity<Applicant> getApplicantById(@PathVariable("id") long id) {
//	Optional<Applicant> applicantData = applicantRepository.findById(id);
//
//	if (applicantData.isPresent()) {
//		return new ResponseEntity<>(applicantData.get(), HttpStatus.OK);
//	} else {
//		return new ResponseEntity<>(HttpStatus.NOT_FOUND);
//	}
//}

@GetMapping("/applicants/aurn")
public ResponseEntity<List<Applicant>> findByAurn(@RequestParam String aurn) {
	try {
		List<Applicant> applicants = applicantRepository.findByAurn(aurn);
		System.out.println("Msg Received");
		if (applicants.isEmpty()) {
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}
		return new ResponseEntity<>(applicants, HttpStatus.OK);
	} catch (Exception e) {
		return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
	}
}

@PostMapping("/applicants")
public ResponseEntity<Applicant> createApplicant(@RequestBody Applicant applicant) {
	try {
		System.out.println("msg received for post"+ applicant);
		Applicant _applicant = applicantRepository.save(new Applicant(applicant.getAurn(), applicant.getPassportno(), applicant.getFirstname(), applicant.getLastname(), applicant.getDob(), applicant.getGender(), applicant.getCountry()));
		return new ResponseEntity<>(_applicant, HttpStatus.CREATED);
	} 
	
	catch (Exception e) {
		return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}

//@GetMapping("/applicants/{aurn}")
//public ResponseEntity<Applicant> getApplicantByAurn(@PathVariable("aurn") String aurn) {
//	List<Applicant> applicantData = applicantRepository.findByAurn(aurn);
//
//	if (applicantData.isPresent()) {
//		return new ResponseEntity<>(applicantData.get(), HttpStatus.OK);
//	} else {
//		return new ResponseEntity<>(HttpStatus.NOT_FOUND);
//	}
//}
}
