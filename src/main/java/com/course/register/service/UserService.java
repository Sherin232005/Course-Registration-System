package com.course.register.service;

import com.course.register.entity.User;
import com.course.register.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Register Student
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    // Login
    public User login(String email, String password) {

        Optional<User> user = userRepository.findByEmail(email);

        if(user.isPresent()) {

            if(user.get().getPassword().equals(password)) {
                return user.get();
            }

        }

        return null;
    }
}