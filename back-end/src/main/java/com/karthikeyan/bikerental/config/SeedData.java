package com.karthikeyan.bikerental.config;

import com.karthikeyan.bikerental.model.AppUser;
import com.karthikeyan.bikerental.model.Bike;
import com.karthikeyan.bikerental.repo.BikeRepository;
import com.karthikeyan.bikerental.repo.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class SeedData {

    @Bean
    CommandLineRunner seedInitialData(BikeRepository bikes, UserRepository users) {
        return args -> {
            String adminEmail = System.getenv().getOrDefault(
                    "ADMIN_EMAIL", "admin@rideease.com").trim();

            if (users.findByEmailIgnoreCase(adminEmail).isEmpty()) {
                String adminPassword = System.getenv("ADMIN_PASSWORD");
                if (adminPassword == null || adminPassword.length() < 12) {
                    throw new IllegalStateException(
                            "Set ADMIN_PASSWORD to a unique password of at least 12 characters "
                            + "before the first application startup.");
                }

                AppUser admin = new AppUser();
                admin.fullName = "RideEase Administrator";
                admin.email = adminEmail;
                admin.passwordHash = new BCryptPasswordEncoder(12).encode(adminPassword);
                admin.role = "ADMIN";
                users.save(admin);
            }

            if (bikes.count() == 0) {
                bikes.save(new Bike(
                        "Royal Enfield Classic 350", "Royal Enfield", "Cruiser",
                        "Comfortable retro motorcycle for city and highway rides.",
                        899, "/images/bikes/royalenfieldclassic350.jpg", "TN-01-RE-3501"));

                bikes.save(new Bike(
                        "KTM Duke 200", "KTM", "Street",
                        "Agile street bike with sporty handling.",
                        1099, "/images/bikes/ktm390duke.jpg", "TN-02-KTM-2001"));

                bikes.save(new Bike(
                        "Yamaha R15 V4", "Yamaha", "Sports",
                        "Sporty fully-faired motorcycle for exciting rides.",
                        1299, "/images/bikes/yamahar15v4.jpg", "TN-03-YAM-1501"));

                bikes.save(new Bike(
                        "Honda Activa 6G", "Honda", "Scooter",
                        "Easy and economical scooter for daily commuting.",
                        499, "/images/bike.jpg", "TN-04-HON-0601"));

                bikes.save(new Bike(
                        "Bajaj Pulsar NS200", "Bajaj", "Street",
                        "Powerful commuter with a sporty character.",
                        799, "/images/bikes/bajajpulsarns200.jpg", "TN-05-BAJ-2001"));
            }
        };
    }
}
