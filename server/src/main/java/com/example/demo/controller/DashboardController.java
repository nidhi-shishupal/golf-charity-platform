package com.example.demo.controller;

import com.example.demo.dto.DashboardDTO;
import com.example.demo.service.ScoreService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    @Autowired
    private ScoreService scoreService;

    @GetMapping
    public DashboardDTO getDashboard(HttpServletRequest request) {

        String email = (String) request.getAttribute("email");

        if (email == null) {
            throw new RuntimeException("Unauthorized");
        }

        return scoreService.getDashboard(email);
    }
}