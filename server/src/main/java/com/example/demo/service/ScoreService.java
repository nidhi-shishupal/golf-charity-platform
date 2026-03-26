package com.example.demo.service;

import com.example.demo.entity.Score;
import com.example.demo.entity.User;
import com.example.demo.repository.ScoreRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.WinnerRepository;
import com.example.demo.repository.SubscriptionRepository;
import com.example.demo.dto.LeaderboardDTO;
import com.example.demo.dto.DashboardDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ScoreService {

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WinnerRepository winnerRepository;

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    public String addScore(String email, int scoreValue) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Score> scores = scoreRepository.findByUserOrderByDateDesc(user);

        // keep only last 5 scores
        if (scores.size() >= 5) {
            Score oldest = scores.get(scores.size() - 1);
            scoreRepository.delete(oldest);
        }

        Score score = new Score();
        score.setScore(scoreValue);
        score.setDate(LocalDate.now());
        score.setUser(user);

        scoreRepository.save(score);

        return "Score added!";
    }

    public List<Score> getUserScores(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return scoreRepository.findByUserOrderByDateDesc(user);
    }

    public List<LeaderboardDTO> getLeaderboard() {

        List<Score> scores = scoreRepository.findTopScores();

        List<LeaderboardDTO> leaderboard = new ArrayList<>();

        int rank = 1;

        for (Score s : scores) {
            leaderboard.add(new LeaderboardDTO(
                    rank++,
                    s.getUser().getEmail(),
                    s.getScore()));
        }

        return leaderboard;
    }

    public DashboardDTO getDashboard(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // get user scores
        List<Score> userScores = scoreRepository.findByUserOrderByDateDesc(user);

        int totalScore = userScores.stream()
                .mapToInt(Score::getScore)
                .sum();

        int latestScore = userScores.isEmpty() ? 0 : userScores.get(0).getScore();

        // get all scores sorted (leaderboard logic)
        List<Score> allScores = scoreRepository.findTopScores();

        // calculate rank
        int rank = 1;
        for (Score s : allScores) {
            if (s.getUser().getId().equals(user.getId())) {
                break;
            }
            rank++;
        }

        DashboardDTO dto = new DashboardDTO(
                user.getName(),
                totalScore,
                latestScore,
                rank);

        // Charity
        if (user.getCharity() != null) {
            dto.setCharityName(user.getCharity().getName());
        }

        // Subscription
        subscriptionRepository.findByUser(user).ifPresent(sub -> {
            if (sub.getExpiryDate().isBefore(java.time.LocalDate.now())) {
                dto.setSubscriptionStatus("EXPIRED");
            } else {
                dto.setSubscriptionStatus("ACTIVE");
            }
        });

        // Winnings
        double winnings = winnerRepository.findAll().stream()
                .filter(w -> w.getUser().getId().equals(user.getId()))
                .mapToDouble(w -> w.getPrizeAmount())
                .sum();

        dto.setTotalWinnings(winnings);

        return dto;
    }
}