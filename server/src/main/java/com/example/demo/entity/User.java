package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    private String role; // USER / ADMIN

    @ManyToOne
    @JoinColumn(name = "charity_id")
    private Charity charity;

    private boolean verified = false;
    private String verificationToken;
    private String resetToken;
}