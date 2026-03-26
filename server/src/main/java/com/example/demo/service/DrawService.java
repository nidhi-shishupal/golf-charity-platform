package com.example.demo.service;

import com.example.demo.entity.Score;
import com.example.demo.entity.Winner;
import com.example.demo.repository.ScoreRepository;
import com.example.demo.repository.WinnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;

@Service
public class DrawService {

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private WinnerRepository winnerRepository;

    public Winner pickWinner() {

        List<Score> topScores = scoreRepository.findTop10ByOrderByScoreDesc();

        if (topScores.isEmpty()) {
            throw new RuntimeException("No scores available");
        }

        Random random = new Random();

        Score selected = topScores.get(random.nextInt(topScores.size()));

        Winner winner = new Winner();

        winner.setUser(selected.getUser());

        // smarter prize logic
        double prize;
        int score = selected.getScore();

        if (score >= 40) {
            prize = 10000;
        } else if (score >= 30) {
            prize = 5000;
        } else {
            prize = 2000;
        }

        winner.setPrizeAmount(prize);
        winner.setStatus("PENDING");

        return winnerRepository.save(winner);
    }
}