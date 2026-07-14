package com.course.register.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.course.register.entity.Registration;
import com.course.register.repository.RegistrationRepository;

@Service
public class RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    // Register Course

   public Registration registerCourse(Registration registration) {

    Optional<Registration> existingRegistration =
            registrationRepository.findByStudentIdAndCourseId(
                    registration.getStudent().getId(),
                    registration.getCourse().getId()
            );

    if (existingRegistration.isPresent()) {
        throw new RuntimeException("You have already registered for this course.");
    }

    registration.setRegistrationDate(LocalDate.now());

    return registrationRepository.save(registration);
}

    // View All Registrations

    public List<Registration> getAllRegistrations() {

        return registrationRepository.findAll();

    }

    public List<Registration> getRegistrationsByStudent(Long studentId) {

        return registrationRepository.findByStudentId(studentId);

    }

    public void deleteRegistration(Long id) {

        registrationRepository.deleteById(id);

    }

}