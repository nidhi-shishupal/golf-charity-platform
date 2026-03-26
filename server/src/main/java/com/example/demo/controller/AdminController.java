package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.entity.Charity;
import com.example.demo.entity.Winner;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.CharityRepository;
import com.example.demo.service.DrawService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CharityRepository charityRepository;

    @Autowired
    private DrawService drawService;

    @GetMapping("/users")
    public List<User> getUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/charities")
    public List<Charity> getCharities() {
        return charityRepository.findAll();
    }

    @PostMapping("/draw")
    public Winner runDraw() {
        return drawService.pickWinner();
    }
}