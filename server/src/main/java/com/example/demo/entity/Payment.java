package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String status; // SUCCESS / FAILED

    private int amount;

    private LocalDateTime createdAt;
}