package com.example.demo.service;

import com.example.demo.entity.Charity;
import com.example.demo.entity.User;
import com.example.demo.repository.CharityRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;
import java.util.List;

@Service
public class CharityService {

    @Autowired
    private CharityRepository charityRepository;

    @Autowired
    private UserRepository userRepository;

    // get all charities
    public List<Charity> getAllCharities() {
        return charityRepository.findAll();
    }

    // select charity
    public String selectCharity(Long charityId) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Charity charity = charityRepository.findById(charityId)
                .orElseThrow(() -> new RuntimeException("Charity not found"));

        user.setCharity(charity);
        userRepository.save(user);

        return "Charity selected!";
    }
}