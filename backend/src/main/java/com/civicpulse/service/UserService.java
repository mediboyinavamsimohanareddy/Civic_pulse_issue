package com.civicpulse.service;

import com.civicpulse.dto.UserDto;
import com.civicpulse.entity.User;
import com.civicpulse.repository.UserRepository;
import com.civicpulse.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    public UserDto getUserProfile(String email) {
        User user = getUserByEmail(email);
        return new UserDto(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }
}
