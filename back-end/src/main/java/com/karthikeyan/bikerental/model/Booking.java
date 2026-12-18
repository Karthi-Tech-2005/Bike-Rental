package com.karthikeyan.bikerental.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.Instant;

@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(optional = false)
    public AppUser user;
    @ManyToOne(optional = false)
    public Bike bike;
    @Column(nullable = false)
    public LocalDate startDate;
    @Column(nullable = false)
    public LocalDate endDate;
    public long totalDays;
    public double totalAmount;
    public String status = "PENDING";
    public Instant createdAt = Instant.now();

    public Booking() {
    }
}
