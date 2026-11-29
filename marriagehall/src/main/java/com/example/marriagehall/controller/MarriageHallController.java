package com.example.marriagehall.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.marriagehall.dto.HallBookingDTO;
import com.example.marriagehall.service.MarriageHallService;

import jakarta.validation.Valid;

/**
 * REST Controller for Marriage Hall Booking Management System.
 * Presentation Layer (Layer 1) handling all incoming HTTP requests.
 * Uses constructor injection and executes Bean Validation via @Valid.
 *
 * Base URL: /api/v1/hall-bookings
 */
@RestController
@RequestMapping("/api/v1/hall-bookings")
@CrossOrigin(origins = "*")
public class MarriageHallController {

    private final MarriageHallService service;

    // ==================== Constructor Injection ====================

    public MarriageHallController(MarriageHallService service) {
        this.service = service;
    }

    // ==================== CRUD Endpoints ====================

    /**
     * 1. Add a new booking.
     * POST /api/v1/hall-bookings
     * Returns: 201 CREATED
     */
    @PostMapping
    public ResponseEntity<HallBookingDTO> addBooking(@Valid @RequestBody HallBookingDTO bookingDTO) {
        HallBookingDTO createdBooking = service.addBooking(bookingDTO);
        return new ResponseEntity<>(createdBooking, HttpStatus.CREATED);
    }

    /**
     * 2. Display all bookings.
     * GET /api/v1/hall-bookings
     * Returns: 200 OK
     */
    @GetMapping
    public ResponseEntity<List<HallBookingDTO>> getAllBookings() {
        List<HallBookingDTO> bookings = service.getAllBookings();
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    /**
     * 3. Get booking by ID.
     * GET /api/v1/hall-bookings/{id}
     * Returns: 200 OK
     */
    @GetMapping("/{id}")
    public ResponseEntity<HallBookingDTO> getBookingById(@PathVariable Integer id) {
        HallBookingDTO booking = service.getBookingById(id);
        return new ResponseEntity<>(booking, HttpStatus.OK);
    }

    /**
     * 4. Update an existing booking.
     * PUT /api/v1/hall-bookings/{id}
     * Returns: 200 OK
     */
    @PutMapping("/{id}")
    public ResponseEntity<HallBookingDTO> updateBooking(
            @PathVariable Integer id,
            @Valid @RequestBody HallBookingDTO bookingDTO) {
        HallBookingDTO updatedBooking = service.updateBooking(id, bookingDTO);
        return new ResponseEntity<>(updatedBooking, HttpStatus.OK);
    }

    /**
     * 5. Cancel (delete) a booking.
     * DELETE /api/v1/hall-bookings/{id}
     * Returns: 204 NO CONTENT
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(@PathVariable Integer id) {
        service.cancelBooking(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // ==================== Report Endpoints ====================

    /**
     * 6. Report by Event Date Range.
     * GET /api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD
     * Returns: 200 OK
     */
    @GetMapping("/reports/dates")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<HallBookingDTO> bookings = service.getBookingsByDateRange(start, end);
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    /**
     * 7. Report by Hall Capacity.
     * GET /api/v1/hall-bookings/reports/capacity?minCapacity=200
     * Returns: 200 OK
     */
    @GetMapping("/reports/capacity")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByCapacity(
            @RequestParam Integer minCapacity) {
        List<HallBookingDTO> bookings = service.getBookingsByCapacity(minCapacity);
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    /**
     * 8. Report by Booking Status.
     * GET /api/v1/hall-bookings/reports/status?status=CONFIRMED
     * Returns: 200 OK
     */
    @GetMapping("/reports/status")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByStatus(
            @RequestParam String status) {
        List<HallBookingDTO> bookings = service.getBookingsByStatus(status);
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }
}
