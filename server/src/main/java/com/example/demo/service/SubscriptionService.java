package com.example.demo.service;

import com.example.demo.entity.Subscription;
import com.example.demo.entity.User;
import com.example.demo.repository.SubscriptionRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class SubscriptionService {

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    @Autowired
    private UserRepository userRepository;

    public String subscribeUser(String email, String planType) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Subscription subscription = subscriptionRepository
                .findByUser(user)
                .orElse(new Subscription());

        subscription.setUser(user);
        subscription.setPlanType(planType);
        subscription.setStatus("ACTIVE");

        // add safety
        if (subscription.getExpiryDate() != null &&
                subscription.getExpiryDate().isBefore(LocalDate.now())) {

            subscription.setStatus("EXPIRED");
        }

        // expiry logic
        if (planType.equalsIgnoreCase("MONTHLY")) {
            subscription.setExpiryDate(LocalDate.now().plusMonths(1));
        } else if (planType.equalsIgnoreCase("YEARLY")) {
            subscription.setExpiryDate(LocalDate.now().plusYears(1));
        }

        subscriptionRepository.save(subscription);

        return "Subscription activated!";
    }
}