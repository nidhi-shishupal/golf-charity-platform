package com.example.demo.controller;

import com.example.demo.service.SubscriptionService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/subscription")
@CrossOrigin
public class SubscriptionController {

    @Autowired
    private SubscriptionService subscriptionService;

    @PostMapping
    public String subscribe(
            HttpServletRequest request,
            @RequestParam String planType) {
        String email = (String) request.getAttribute("email");

        if (email == null) {
            return "Unauthorized";
        }

        return subscriptionService.subscribeUser(email, planType);
    }
}