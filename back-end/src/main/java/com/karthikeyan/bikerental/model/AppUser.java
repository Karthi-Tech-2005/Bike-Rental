package com.karthikeyan.bikerental.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "app_users")
public class AppUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false)
    public String fullName;
    @Column(nullable = false, unique = true)
    public String email;
    public String phone;
    public String address;
    @Column(nullable = false)
    public String passwordHash;
    @Column(nullable = false)
    public String role = "CUSTOMER";
    @Column(length = 64)
    public String tokenHash;
    public Instant tokenExpiresAt;
    public int failedLoginAttempts = 0;
    public Instant lockedUntil;
    public Instant createdAt = Instant.now();

    public AppUser() {
    }
}
