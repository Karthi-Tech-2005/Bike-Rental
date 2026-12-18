package com.karthikeyan.bikerental.model;

import jakarta.persistence.*;

@Entity
@Table(name = "bike")
public class Bike {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(name = "name", nullable = false, length = 255)
    public String name;

    @Column(name = "brand", length = 255)
    public String brand;

    @Column(name = "category", length = 255)
    public String category;

    @Column(name = "description", length = 2000)
    public String description;

    @Column(name = "image_url", length = 1000)
    public String imageUrl;

    @Column(name = "price_per_day", nullable = false)
    public double pricePerDay;

    @Column(name = "available", nullable = false)
    public boolean available = true;

    @Column(name = "registration_number", length = 255)
    public String registrationNumber;

    public Bike() {
    }

    public Bike(String name, String brand, String category,
            String description, double pricePerDay,
            String imageUrl, String registrationNumber) {
        this.name = name;
        this.brand = brand;
        this.category = category;
        this.description = description;
        this.pricePerDay = pricePerDay;
        this.imageUrl = imageUrl;
        this.registrationNumber = registrationNumber;
        this.available = true;
    }
}