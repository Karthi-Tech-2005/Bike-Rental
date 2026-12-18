
package com.karthikeyan.bikerental.api;

import com.karthikeyan.bikerental.model.*;
import com.karthikeyan.bikerental.repo.*;

import jakarta.transaction.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final UserRepository users;
    private final BikeRepository bikes;
    private final BookingRepository bookings;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    private final SecureRandom random = new SecureRandom();

    private final Map<String, ArrayDeque<Instant>> attempts = new ConcurrentHashMap<>();

    private static final Duration TOKEN_TTL = Duration.ofHours(8);

    public ApiController(
            UserRepository u,
            BikeRepository b,
            BookingRepository r) {

        users = u;
        bikes = b;
        bookings = r;
    }

    // ================= COMMON METHODS =================

    private ResponseEntity<?> error(
            String message,
            HttpStatus status) {

        return ResponseEntity.status(status)
                .body(Map.of("message", message));
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }

    private String hash(String token) {

        try {
            return HexFormat.of().formatHex(
                    MessageDigest.getInstance("SHA-256")
                            .digest(token.getBytes(StandardCharsets.UTF_8)));

        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    private String newToken() {

        byte[] bytes = new byte[32];
        random.nextBytes(bytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(bytes);
    }

    private AppUser current(String auth) {

        if (auth == null || !auth.startsWith("Bearer ")) {
            return null;
        }

        String raw = auth.substring(7).trim();

        if (raw.isEmpty()) {
            return null;
        }

        AppUser user = users.findByTokenHash(hash(raw))
                .orElse(null);

        if (user == null) {
            return null;
        }

        if (user.tokenExpiresAt == null ||
                user.tokenExpiresAt.isBefore(Instant.now())) {

            user.tokenHash = null;
            user.tokenExpiresAt = null;

            users.save(user);

            return null;
        }

        return user;
    }

    private boolean admin(AppUser user) {

        return user != null &&
                "ADMIN".equals(user.role);
    }

    private Map<String, Object> userData(AppUser user) {

        Map<String, Object> data = new LinkedHashMap<>();

        data.put("id", user.id);
        data.put("fullName", user.fullName);
        data.put("email", user.email);
        data.put("phone", Objects.toString(user.phone, ""));
        data.put("address", Objects.toString(user.address, ""));
        data.put("role", user.role);

        return data;
    }

    private Map<String, Object> issueToken(AppUser user) {

        String raw = newToken();

        user.tokenHash = hash(raw);
        user.tokenExpiresAt = Instant.now().plus(TOKEN_TTL);
        user.failedLoginAttempts = 0;
        user.lockedUntil = null;

        users.save(user);

        return Map.of(
                "token", raw,
                "expiresInSeconds", TOKEN_TTL.toSeconds(),
                "user", userData(user));
    }

    // ================= LOGIN SECURITY =================

    private boolean rateLimited(String key) {

        Instant now = Instant.now();

        ArrayDeque<Instant> queue = attempts.computeIfAbsent(
                key,
                k -> new ArrayDeque<>());

        synchronized (queue) {

            while (!queue.isEmpty() &&
                    queue.peekFirst().isBefore(
                            now.minus(Duration.ofMinutes(15)))) {

                queue.removeFirst();
            }

            if (queue.size() >= 8) {
                return true;
            }

            queue.addLast(now);

            return false;
        }
    }

    private ResponseEntity<?> authenticate(
            Map<String, String> body,
            boolean adminOnly) {

        if (body == null) {
            return error(
                    "Email and password are required.",
                    HttpStatus.BAD_REQUEST);
        }

        String email = body.getOrDefault("email", "")
                .trim()
                .toLowerCase(Locale.ROOT);

        String password = body.getOrDefault("password", "");

        if (email.isBlank() || password.isBlank()) {
            return error(
                    "Email and password are required.",
                    HttpStatus.BAD_REQUEST);
        }

        if (rateLimited(email)) {
            return error(
                    "Too many login attempts. Try again in 15 minutes.",
                    HttpStatus.TOO_MANY_REQUESTS);
        }

        AppUser user = users.findByEmailIgnoreCase(email)
                .orElse(null);

        if (user == null) {
            return error(
                    "Invalid email or password.",
                    HttpStatus.UNAUTHORIZED);
        }

        if (user.lockedUntil != null &&
                user.lockedUntil.isAfter(Instant.now())) {

            return error(
                    "Account temporarily locked. Try again later.",
                    HttpStatus.LOCKED);
        }

        boolean invalidRole = (adminOnly && !admin(user)) ||
                (!adminOnly && admin(user));

        if (invalidRole ||
                !encoder.matches(password, user.passwordHash)) {

            user.failedLoginAttempts++;

            if (user.failedLoginAttempts >= 5) {

                user.lockedUntil = Instant.now().plus(Duration.ofMinutes(15));

                user.failedLoginAttempts = 0;
            }

            users.save(user);

            return error(
                    "Invalid email or password.",
                    HttpStatus.UNAUTHORIZED);
        }

        return ResponseEntity.ok(issueToken(user));
    }

    // ================= AUTHENTICATION =================

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(
            @RequestBody(required = false) Map<String, String> body) {

        if (body == null) {
            return error(
                    "Registration details are required.",
                    HttpStatus.BAD_REQUEST);
        }

        String name = body.getOrDefault("fullName", "").trim();

        String email = body.getOrDefault("email", "")
                .trim()
                .toLowerCase(Locale.ROOT);

        String password = body.getOrDefault("password", "");

        if (name.length() < 2 ||
                name.length() > 100 ||
                Objects.toString(body.get("phone"), "").length() > 30 ||
                Objects.toString(body.get("address"), "").length() > 255 ||
                !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$") ||
                password.length() < 10 ||
                password.length() > 72) {

            return error(
                    "Enter a valid name and email. Password must be 10–72 characters.",
                    HttpStatus.BAD_REQUEST);
        }

        if (users.findByEmailIgnoreCase(email).isPresent()) {

            return error(
                    "An account with this email already exists.",
                    HttpStatus.CONFLICT);
        }

        AppUser user = new AppUser();

        user.fullName = name;
        user.email = email;
        user.phone = clean(body.get("phone"));
        user.address = clean(body.get("address"));
        user.passwordHash = encoder.encode(password);
        user.role = "CUSTOMER";

        users.save(user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(issueToken(user));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(
            @RequestBody(required = false) Map<String, String> body) {

        return authenticate(body, false);
    }

    @PostMapping("/auth/admin/login")
    public ResponseEntity<?> adminLogin(
            @RequestBody(required = false) Map<String, String> body) {

        return authenticate(body, true);
    }

    @PostMapping("/auth/logout")
    public ResponseEntity<?> logout(
            @RequestHeader(value = "Authorization", required = false) String auth) {

        AppUser user = current(auth);

        if (user != null) {

            user.tokenHash = null;
            user.tokenExpiresAt = null;

            users.save(user);
        }

        return ResponseEntity.ok(
                Map.of("message", "Logged out"));
    }

    @GetMapping("/auth/me")
    public ResponseEntity<?> me(
            @RequestHeader(value = "Authorization", required = false) String auth) {

        AppUser user = current(auth);

        if (user == null) {
            return error(
                    "Session expired. Please log in again.",
                    HttpStatus.UNAUTHORIZED);
        }

        return ResponseEntity.ok(userData(user));
    }

    // ================= BIKE MANAGEMENT =================

    @GetMapping("/bikes")
    public List<Bike> allBikes(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean available) {

        return bikes.findAll().stream()

                .filter(b -> available == null ||
                        b.available == available)

                .filter(b -> category == null ||
                        category.isBlank() ||
                        (b.category != null &&
                                b.category.equalsIgnoreCase(category)))

                .filter(b -> {

                    if (search == null || search.isBlank()) {
                        return true;
                    }

                    String text = Objects.toString(b.name, "") + " " +
                            Objects.toString(b.brand, "") + " " +
                            Objects.toString(b.category, "");

                    return text.toLowerCase(Locale.ROOT)
                            .contains(search.toLowerCase(Locale.ROOT));
                })

                .toList();
    }

    @GetMapping("/bikes/{id}")
    public ResponseEntity<?> bike(
            @PathVariable Long id) {

        return bikes.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> error("Bike not found.", HttpStatus.NOT_FOUND));
    }

    // ADD BIKE

    @PostMapping("/bikes")
    public ResponseEntity<?> addBike(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @RequestBody(required = false) Bike input) {

        if (!admin(current(auth))) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        if (input == null) {
            return error(
                    "Bike details are required.",
                    HttpStatus.BAD_REQUEST);
        }

        if (input.name == null || input.name.isBlank()) {
            return error(
                    "Bike name is required.",
                    HttpStatus.BAD_REQUEST);
        }

        if (!Double.isFinite(input.pricePerDay) ||
                input.pricePerDay <= 0) {

            return error(
                    "Enter a valid positive daily price.",
                    HttpStatus.BAD_REQUEST);
        }

        Bike bike = new Bike();

        bike.id = null;
        bike.name = input.name.trim();
        bike.brand = clean(input.brand);
        bike.category = clean(input.category);
        bike.description = clean(input.description);
        bike.imageUrl = clean(input.imageUrl);
        bike.registrationNumber = clean(input.registrationNumber);
        bike.pricePerDay = input.pricePerDay;
        bike.available = input.available;

        Bike savedBike = bikes.save(bike);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedBike);
    }

    // UPDATE BIKE

    @PutMapping("/bikes/{id}")
    public ResponseEntity<?> updateBike(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @PathVariable Long id,

            @RequestBody(required = false) Bike input) {

        if (!admin(current(auth))) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        if (input == null) {
            return error(
                    "Bike details are required.",
                    HttpStatus.BAD_REQUEST);
        }

        if (input.name == null || input.name.isBlank()) {
            return error(
                    "Bike name is required.",
                    HttpStatus.BAD_REQUEST);
        }

        if (!Double.isFinite(input.pricePerDay) ||
                input.pricePerDay <= 0) {

            return error(
                    "Enter a valid positive daily price.",
                    HttpStatus.BAD_REQUEST);
        }

        Bike bike = bikes.findById(id).orElse(null);

        if (bike == null) {
            return error(
                    "Bike not found.",
                    HttpStatus.NOT_FOUND);
        }

        bike.name = input.name.trim();
        bike.brand = clean(input.brand);
        bike.category = clean(input.category);
        bike.description = clean(input.description);
        bike.imageUrl = clean(input.imageUrl);
        bike.registrationNumber = clean(input.registrationNumber);
        bike.pricePerDay = input.pricePerDay;
        bike.available = input.available;

        return ResponseEntity.ok(bikes.save(bike));
    }

    // DELETE BIKE

    @DeleteMapping("/bikes/{id}")
    public ResponseEntity<?> deleteBike(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @PathVariable Long id) {

        if (!admin(current(auth))) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        if (!bikes.existsById(id)) {
            return error(
                    "Bike not found.",
                    HttpStatus.NOT_FOUND);
        }

        if (bookings.existsByBikeId(id)) {
            return error(
                    "This bike has booking history and cannot be deleted. Mark it unavailable instead.",
                    HttpStatus.CONFLICT);
        }

        bikes.deleteById(id);

        return ResponseEntity.noContent().build();
    }

    // ================= BOOKING METHODS =================

    private Map<String, Object> bookingData(Booking b) {

        Map<String, Object> data = new LinkedHashMap<>();

        data.put("id", b.id);

        data.put("user", Map.of(
                "id", b.user.id,
                "fullName", b.user.fullName,
                "email", b.user.email));

        data.put("bike", Map.of(
                "id", b.bike.id,
                "name", b.bike.name,
                "brand", Objects.toString(b.bike.brand, "")));

        data.put("startDate", b.startDate);
        data.put("endDate", b.endDate);
        data.put("totalDays", b.totalDays);
        data.put("totalAmount", b.totalAmount);
        data.put("status", b.status);
        data.put("createdAt", b.createdAt);
        data.put("phone", Objects.toString(b.user.phone, ""));
        data.put("address", Objects.toString(b.user.address, ""));

        return data;
    }

    private boolean overlaps(
            Long bikeId,
            LocalDate start,
            LocalDate end,
            Set<String> statuses,
            Long exceptId) {

        return bookings.existsOverlappingBooking(
                bikeId,
                start,
                end,
                statuses,
                exceptId);
    }

    @PostMapping("/bookings")
    @Transactional
    public ResponseEntity<?> createBooking(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @RequestBody(required = false) Map<String, String> body) {

        AppUser user = current(auth);

        if (user == null) {
            return error(
                    "Please log in before booking.",
                    HttpStatus.UNAUTHORIZED);
        }

        if (body == null ||
                body.get("bikeId") == null ||
                body.get("startDate") == null ||
                body.get("endDate") == null) {

            return error(
                    "bikeId, startDate and endDate are required.",
                    HttpStatus.BAD_REQUEST);
        }

        final Long bikeId;
        final LocalDate start;
        final LocalDate end;

        try {

            bikeId = Long.valueOf(body.get("bikeId"));
            start = LocalDate.parse(body.get("startDate"));
            end = LocalDate.parse(body.get("endDate"));

        } catch (DateTimeException | NumberFormatException ex) {

            return error(
                    "Please provide a valid bikeId and dates in YYYY-MM-DD format.",
                    HttpStatus.BAD_REQUEST);
        }

        if (bikeId <= 0) {
            return error(
                    "bikeId must be positive.",
                    HttpStatus.BAD_REQUEST);
        }

        if (start.isBefore(LocalDate.now()) ||
                end.isBefore(start) ||
                ChronoUnit.DAYS.between(start, end) > 30) {

            return error(
                    "Choose valid dates. Rentals can be up to 31 days.",
                    HttpStatus.BAD_REQUEST);
        }

        Bike bike = bikes.findByIdForUpdate(bikeId)
                .orElse(null);

        if (bike == null || !bike.available) {
            return error(
                    "This bike is not available.",
                    HttpStatus.CONFLICT);
        }

        if (overlaps(
                bikeId,
                start,
                end,
                Set.of("PENDING", "CONFIRMED"),
                null)) {

            return error(
                    "This bike already has a pending or confirmed booking for those dates.",
                    HttpStatus.CONFLICT);
        }

        Booking booking = new Booking();

        booking.user = user;
        booking.bike = bike;
        booking.startDate = start;
        booking.endDate = end;

        booking.totalDays = ChronoUnit.DAYS.between(start, end) + 1;

        booking.totalAmount = booking.totalDays * bike.pricePerDay;

        booking.status = "PENDING";

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(bookingData(bookings.save(booking)));
    }

    @GetMapping("/bookings/my")
    public ResponseEntity<?> myBookings(
            @RequestHeader(value = "Authorization", required = false) String auth) {

        AppUser user = current(auth);

        if (user == null) {
            return error(
                    "Please log in.",
                    HttpStatus.UNAUTHORIZED);
        }

        return ResponseEntity.ok(
                bookings.findByUserIdOrderByCreatedAtDesc(user.id)
                        .stream()
                        .map(this::bookingData)
                        .toList());
    }

    @GetMapping("/bookings")
    public ResponseEntity<?> allBookings(
            @RequestHeader(value = "Authorization", required = false) String auth) {

        AppUser user = current(auth);

        if (!admin(user)) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        return ResponseEntity.ok(
                bookings.findAll()
                        .stream()
                        .sorted(
                                Comparator.comparing(
                                        (Booking b) -> b.createdAt).reversed())
                        .map(this::bookingData)
                        .toList());
    }

    // ================= ADMIN USERS =================

    @GetMapping("/admin/users")
    public ResponseEntity<?> customers(
            @RequestHeader(value = "Authorization", required = false) String auth) {

        if (!admin(current(auth))) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        return ResponseEntity.ok(
                users.findAll()
                        .stream()
                        .filter(x -> "CUSTOMER".equals(x.role))
                        .map(this::userData)
                        .toList());
    }

    // ================= ADMIN BOOKING DECISION =================

    @PatchMapping("/admin/bookings/{id}/decision")
    @Transactional
    public ResponseEntity<?> decideBooking(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @PathVariable Long id,

            @RequestBody(required = false) Map<String, String> body) {

        if (!admin(current(auth))) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        if (body == null) {
            return error(
                    "Booking decision is required.",
                    HttpStatus.BAD_REQUEST);
        }

        Booking booking = bookings.findById(id).orElse(null);

        if (booking == null) {
            return error(
                    "Booking not found.",
                    HttpStatus.NOT_FOUND);
        }

        bikes.findByIdForUpdate(booking.bike.id);

        if (!"PENDING".equals(booking.status)) {
            return error(
                    "Only pending bookings can be reviewed.",
                    HttpStatus.CONFLICT);
        }

        String decision = body.getOrDefault("decision", "")
                .toUpperCase(Locale.ROOT);

        if (!Set.of("CONFIRMED", "REJECTED").contains(decision)) {
            return error(
                    "Decision must be CONFIRMED or REJECTED.",
                    HttpStatus.BAD_REQUEST);
        }

        if ("CONFIRMED".equals(decision) &&
                overlaps(
                        booking.bike.id,
                        booking.startDate,
                        booking.endDate,
                        Set.of("CONFIRMED"),
                        booking.id)) {

            return error(
                    "Another confirmed booking overlaps these dates.",
                    HttpStatus.CONFLICT);
        }

        booking.status = decision;

        return ResponseEntity.ok(
                bookingData(bookings.save(booking)));
    }

    // ================= CANCEL BOOKING =================

    @PatchMapping("/bookings/{id}/cancel")
    @Transactional
    public ResponseEntity<?> cancel(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @PathVariable Long id) {

        AppUser user = current(auth);

        if (user == null) {
            return error(
                    "Please log in.",
                    HttpStatus.UNAUTHORIZED);
        }

        Booking booking = bookings.findById(id).orElse(null);

        if (booking == null) {
            return error(
                    "Booking not found.",
                    HttpStatus.NOT_FOUND);
        }

        if (!booking.user.id.equals(user.id) && !admin(user)) {
            return error(
                    "You cannot cancel this booking.",
                    HttpStatus.FORBIDDEN);
        }

        if (!Set.of("PENDING", "CONFIRMED")
                .contains(booking.status)) {

            return error(
                    "This booking cannot be cancelled.",
                    HttpStatus.CONFLICT);
        }

        booking.status = "CANCELLED";

        return ResponseEntity.ok(
                bookingData(bookings.save(booking)));
    }

    // ================= ADMIN PASSWORD =================

    @PatchMapping("/admin/settings/password")
    public ResponseEntity<?> changeAdminPassword(
            @RequestHeader(value = "Authorization", required = false) String auth,

            @RequestBody(required = false) Map<String, String> body) {

        AppUser user = current(auth);

        if (!admin(user)) {
            return error(
                    "Administrator access required.",
                    HttpStatus.FORBIDDEN);
        }

        if (body == null) {
            return error(
                    "Password details are required.",
                    HttpStatus.BAD_REQUEST);
        }

        String currentPassword = body.getOrDefault("currentPassword", "");

        String newPassword = body.getOrDefault("newPassword", "");

        if (currentPassword.isBlank() ||
                newPassword.length() < 12 ||
                newPassword.length() > 72) {

            return error(
                    "Enter your current password and a new password of 12–72 characters.",
                    HttpStatus.BAD_REQUEST);
        }

        if (!encoder.matches(currentPassword, user.passwordHash)) {
            return error(
                    "Current password is incorrect.",
                    HttpStatus.UNAUTHORIZED);
        }

        if (currentPassword.equals(newPassword)) {
            return error(
                    "Choose a password different from your current password.",
                    HttpStatus.BAD_REQUEST);
        }

        user.passwordHash = encoder.encode(newPassword);

        // Revoke the current session.
        user.tokenHash = null;
        user.tokenExpiresAt = null;

        users.save(user);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Password updated. Please sign in again."));
    }
}
