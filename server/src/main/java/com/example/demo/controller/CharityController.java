package com.example.demo.controller;

import com.example.demo.entity.Charity;
import com.example.demo.service.CharityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/api/charities")
@CrossOrigin
public class CharityController {

    @Autowired
    private CharityService charityService;

    @PostMapping("/select")
    public String selectCharity(@RequestParam Long charityId) {
        return charityService.selectCharity(charityId);
    }

    @GetMapping
    public List<Charity> getCharities() {
        return charityService.getAllCharities();
    }
}