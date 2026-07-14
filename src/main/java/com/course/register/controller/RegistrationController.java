package com.course.register.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.course.register.entity.Registration;
import com.course.register.service.RegistrationService;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @PostMapping
    public Registration registerCourse(@RequestBody Registration registration) {
        return registrationService.registerCourse(registration);
    }

    @GetMapping
    public List<Registration> getAllRegistrations() {
        return registrationService.getAllRegistrations();
    }

    @GetMapping("/student/{studentId}")
    public List<Registration> getStudentRegistrations(@PathVariable Long studentId) {

        return registrationService.getRegistrationsByStudent(studentId);

    }

    @DeleteMapping("/{id}")
    public String deleteRegistration(@PathVariable Long id) {

        registrationService.deleteRegistration(id);

        return "Course Unregistered Successfully";

    }
}