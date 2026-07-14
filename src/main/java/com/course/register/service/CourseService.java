package com.course.register.service;

import com.course.register.entity.Course;
import com.course.register.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    // Add Course
    public Course addCourse(Course course){
        return courseRepository.save(course);
    }

    // View All Courses
    public List<Course> getAllCourses(){
        return courseRepository.findAll();
    }

    // Get Course By Id
    public Course getCourseById(Long id){
        Optional<Course> course = courseRepository.findById(id);
        return course.orElse(null);
    }

    // Update Course
    public Course updateCourse(Long id, Course newCourse){

        Course course = getCourseById(id);

        if(course != null){

            course.setCourseName(newCourse.getCourseName());
            course.setCourseCode(newCourse.getCourseCode());
            course.setDepartment(newCourse.getDepartment());
            course.setCredits(newCourse.getCredits());

            return courseRepository.save(course);
        }

        return null;
    }

    // Delete Course
    public String deleteCourse(Long id){

        courseRepository.deleteById(id);

        return "Course Deleted Successfully";
    }

}