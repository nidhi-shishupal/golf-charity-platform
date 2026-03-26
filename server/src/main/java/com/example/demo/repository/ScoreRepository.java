package com.example.demo.repository;

import com.example.demo.entity.Score;
import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ScoreRepository extends JpaRepository<Score, Long> {
    @Query("""
            SELECT s FROM Score s
            WHERE s.score = (
                SELECT MAX(s2.score)
                FROM Score s2
                WHERE s2.user = s.user
            )
            ORDER BY s.score DESC
            """)
            
    List<Score> findTopScores();

    List<Score> findTop10ByOrderByScoreDesc();

    List<Score> findByUserOrderByDateDesc(User user);
}