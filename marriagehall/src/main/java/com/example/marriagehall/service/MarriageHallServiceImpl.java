package com.example.marriagehall.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.marriagehall.dto.HallBookingDTO;
import com.example.marriagehall.entity.MarriageHallBooking;
import com.example.marriagehall.exception.BookingConflictException;
import com.example.marriagehall.exception.ResourceNotFoundException;
import com.example.marriagehall.repository.MarriageHallRepository;

/**
 * Service implementation containing all business logic and validations
 * for the Marriage Hall Booking Management System.
 *
 * Uses constructor injection (recommended by Spring).
 */
@Service
public class MarriageHallServiceImpl implements MarriageHallService {

    private final MarriageHallRepository repository;

    // ==================== Constructor Injection ====================

    public MarriageHallServiceImpl(MarriageHallRepository repository) {
        this.repository = repository;
    }

    // ==================== CRUD Operations ====================

    /**
     * Add a new booking.
     * Validates all business rules before saving.
     */
    @Override
    public HallBookingDTO addBooking(HallBookingDTO bookingDTO) {
        // Run all business validations
        validateEventDate(bookingDTO.getEventDate());
        validateHallCapacity(bookingDTO.getHallCapacity());
        validateRentAmount(bookingDTO.getRentAmount());
        validateBookingStatus(bookingDTO.getBookingStatus());
        checkForDoubleBooking(bookingDTO.getHallName(), bookingDTO.getEventDate(), 0);

        // Convert DTO to Entity
        MarriageHallBooking entity = convertToEntity(bookingDTO);

        // Save to database
        MarriageHallBooking savedEntity = repository.save(entity);

        // Convert saved Entity back to DTO and return
        return convertToDTO(savedEntity);
    }

    /**
     * Retrieve all bookings.
     */
    @Override
    public List<HallBookingDTO> getAllBookings() {
        List<MarriageHallBooking> bookings = repository.findAll();
        return bookings.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Retrieve a single booking by ID.
     * Throws ResourceNotFoundException if not found.
     */
    @Override
    public HallBookingDTO getBookingById(Integer id) {
        MarriageHallBooking entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found with ID: " + id));
        return convertToDTO(entity);
    }

    /**
     * Update an existing booking.
     * Validates all business rules and checks for double booking (excluding current ID).
     */
    @Override
    public HallBookingDTO updateBooking(Integer id, HallBookingDTO bookingDTO) {
        // Check if booking exists
        MarriageHallBooking existingEntity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found with ID: " + id));

        // Run all business validations
        validateEventDate(bookingDTO.getEventDate());
        validateHallCapacity(bookingDTO.getHallCapacity());
        validateRentAmount(bookingDTO.getRentAmount());
        validateBookingStatus(bookingDTO.getBookingStatus());
        // Exclude current booking ID when checking for double booking
        checkForDoubleBooking(bookingDTO.getHallName(), bookingDTO.getEventDate(), id);

        // Update the existing entity fields
        existingEntity.setCustomerName(bookingDTO.getCustomerName());
        existingEntity.setHallName(bookingDTO.getHallName());
        existingEntity.setEventDate(bookingDTO.getEventDate());
        existingEntity.setHallCapacity(bookingDTO.getHallCapacity());
        existingEntity.setRentAmount(bookingDTO.getRentAmount());
        existingEntity.setBookingStatus(bookingDTO.getBookingStatus());

        // Save updated entity
        MarriageHallBooking updatedEntity = repository.save(existingEntity);

        return convertToDTO(updatedEntity);
    }

    /**
     * Cancel (delete) a booking by ID.
     * Throws ResourceNotFoundException if not found.
     */
    @Override
    public void cancelBooking(Integer id) {
        MarriageHallBooking entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found with ID: " + id));
        repository.delete(entity);
    }

    // ==================== Report Operations ====================

    /**
     * Report: Find bookings between two dates.
     */
    @Override
    public List<HallBookingDTO> getBookingsByDateRange(LocalDate start, LocalDate end) {
        List<MarriageHallBooking> bookings = repository.findByEventDateBetween(start, end);
        return bookings.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Report: Find bookings with hall capacity >= minCapacity.
     */
    @Override
    public List<HallBookingDTO> getBookingsByCapacity(Integer minCapacity) {
        List<MarriageHallBooking> bookings = repository.findByHallCapacityGreaterThanEqual(minCapacity);
        return bookings.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Report: Find bookings by booking status (case-insensitive).
     */
    @Override
    public List<HallBookingDTO> getBookingsByStatus(String status) {
        List<MarriageHallBooking> bookings = repository.findByBookingStatusIgnoreCase(status);
        return bookings.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // ==================== Business Validation Methods ====================

    /**
     * Validates that the event date is in the future.
     * Today's date and past dates are rejected.
     */
    private void validateEventDate(LocalDate eventDate) {
        if (eventDate == null) {
            throw new IllegalArgumentException("Event date is required.");
        }
        if (!eventDate.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Event date must be a future date. Today's date and past dates are not allowed.");
        }
    }

    /**
     * Validates that hall capacity is greater than 50.
     */
    private void validateHallCapacity(Integer hallCapacity) {
        if (hallCapacity == null) {
            throw new IllegalArgumentException("Hall capacity is required.");
        }
        if (hallCapacity <= 50) {
            throw new IllegalArgumentException(
                    "Hall capacity must be greater than 50. Provided: " + hallCapacity);
        }
    }

    /**
     * Validates that rent amount is greater than zero.
     */
    private void validateRentAmount(BigDecimal rentAmount) {
        if (rentAmount == null) {
            throw new IllegalArgumentException("Rent amount is required.");
        }
        if (rentAmount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Rent amount must be greater than zero. Provided: " + rentAmount);
        }
    }

    /**
     * Validates that booking status is one of: CONFIRMED, PENDING, CANCELLED.
     */
    private void validateBookingStatus(String bookingStatus) {
        if (bookingStatus == null || bookingStatus.trim().isEmpty()) {
            throw new IllegalArgumentException("Booking status is required.");
        }
        String upper = bookingStatus.toUpperCase().trim();
        if (!upper.equals("CONFIRMED") && !upper.equals("PENDING") && !upper.equals("CANCELLED")) {
            throw new IllegalArgumentException(
                    "Invalid booking status: '" + bookingStatus +
                    "'. Allowed values are: CONFIRMED, PENDING, CANCELLED.");
        }
    }

    /**
     * Checks for double booking.
     * The same hall cannot be booked by two customers on the same event date,
     * unless the other booking is CANCELLED.
     * During updates, the current booking's own ID is excluded.
     *
     * @param hallName  the hall name to check
     * @param eventDate the event date to check
     * @param bookingID the current booking ID (use 0 for new bookings)
     */
    private void checkForDoubleBooking(String hallName, LocalDate eventDate, Integer bookingID) {
        List<MarriageHallBooking> conflicts = repository.findConflictingBookings(
                hallName, eventDate, bookingID);
        if (!conflicts.isEmpty()) {
            throw new BookingConflictException(
                    "Booking conflict! The hall '" + hallName +
                    "' is already booked on " + eventDate +
                    ". Please choose a different hall or date.");
        }
    }

    // ==================== DTO ↔ Entity Conversion Methods ====================

    /**
     * Converts a HallBookingDTO to a MarriageHallBooking entity.
     */
    private MarriageHallBooking convertToEntity(HallBookingDTO dto) {
        MarriageHallBooking entity = new MarriageHallBooking();
        entity.setCustomerName(dto.getCustomerName());
        entity.setHallName(dto.getHallName());
        entity.setEventDate(dto.getEventDate());
        entity.setHallCapacity(dto.getHallCapacity());
        entity.setRentAmount(dto.getRentAmount());
        entity.setBookingStatus(dto.getBookingStatus().toUpperCase().trim());
        return entity;
    }

    /**
     * Converts a MarriageHallBooking entity to a HallBookingDTO.
     */
    private HallBookingDTO convertToDTO(MarriageHallBooking entity) {
        HallBookingDTO dto = new HallBookingDTO();
        dto.setBookingID(entity.getBookingID());
        dto.setCustomerName(entity.getCustomerName());
        dto.setHallName(entity.getHallName());
        dto.setEventDate(entity.getEventDate());
        dto.setHallCapacity(entity.getHallCapacity());
        dto.setRentAmount(entity.getRentAmount());
        dto.setBookingStatus(entity.getBookingStatus());
        return dto;
    }
}
