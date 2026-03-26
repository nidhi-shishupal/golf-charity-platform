package com.example.demo.controller;

import com.example.demo.service.ScoreService;
import com.example.demo.entity.Score;
import jakarta.servlet.http.HttpServletRequest;
import com.example.demo.dto.LeaderboardDTO;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin
public class ScoreController {

    @Autowired
    private ScoreService scoreService;

    @PostMapping
    public String addScore(
            HttpServletRequest request,
            @RequestParam int score) {
        String email = (String) request.getAttribute("email");

        if (email == null) {
            return "Unauthorized";
        }

        return scoreService.addScore(email, score);
    }

    @GetMapping
    public List<Score> getScores(HttpServletRequest request) {

        String email = (String) request.getAttribute("email");

        if (email == null) {
            throw new RuntimeException("Unauthorized");
        }

        return scoreService.getUserScores(email);
    }

    @GetMapping("/leaderboard")
    public List<LeaderboardDTO> leaderboard() {
        return scoreService.getLeaderboard();
    }
}