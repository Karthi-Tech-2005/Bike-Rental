package com.karthikeyan.bikerental.repo;
import com.karthikeyan.bikerental.model.AppUser; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface UserRepository extends JpaRepository<AppUser,Long>{ Optional<AppUser> findByEmailIgnoreCase(String email); Optional<AppUser> findByTokenHash(String tokenHash); }
