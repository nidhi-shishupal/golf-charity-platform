package com.example.demo.service;

import com.example.demo.entity.Payment;
import com.example.demo.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private SubscriptionService subscriptionService;

    public void savePayment(String email, String orderId, String paymentId, int amount) {

        Payment payment = new Payment();
        payment.setEmail(email);
        payment.setRazorpayOrderId(orderId);
        payment.setRazorpayPaymentId(paymentId);
        payment.setAmount(amount);
        payment.setStatus("SUCCESS");
        payment.setCreatedAt(LocalDateTime.now());
        subscriptionService.subscribeUser(email, "MONTHLY");

        paymentRepository.save(payment);
    }
}