package com.example.demo.controller;

import com.example.demo.entity.Winner;
import com.example.demo.service.DrawService;
import com.example.demo.repository.WinnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/draw")
@CrossOrigin
public class DrawController {

    @Autowired
    private DrawService drawService;

    @Autowired
    private WinnerRepository winnerRepository;

    @PostMapping("/verify")
    public String verifyWinner(@RequestParam Long winnerId) {
        Winner w = winnerRepository.findById(winnerId)
                .orElseThrow(() -> new RuntimeException("Winner not found"));

        w.setStatus("PAID");
        winnerRepository.save(w);

        return "Winner verified and paid!";
    }

    @PostMapping
    public Winner runDraw() {
        return drawService.pickWinner();
    }
}