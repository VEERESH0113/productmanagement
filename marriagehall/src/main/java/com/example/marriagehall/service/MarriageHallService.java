package com.example.marriagehall.service;

import java.time.LocalDate;
import java.util.List;

import com.example.marriagehall.dto.HallBookingDTO;

/**
 * Service interface for Marriage Hall Booking business operations.
 * Defines all business methods that the controller will call.
 */
public interface MarriageHallService {

    /** Create a new booking after validations. */
    HallBookingDTO addBooking(HallBookingDTO bookingDTO);

    /** Retrieve all bookings from the database. */
    List<HallBookingDTO> getAllBookings();

    /** Retrieve a single booking by its ID. */
    HallBookingDTO getBookingById(Integer id);

    /** Update an existing booking after validations. */
    HallBookingDTO updateBooking(Integer id, HallBookingDTO bookingDTO);

    /** Cancel (delete) a booking by its ID. */
    void cancelBooking(Integer id);

    /** Report: Get bookings between two dates. */
    List<HallBookingDTO> getBookingsByDateRange(LocalDate start, LocalDate end);

    /** Report: Get bookings with hall capacity >= minCapacity. */
    List<HallBookingDTO> getBookingsByCapacity(Integer minCapacity);

    /** Report: Get bookings by booking status (case-insensitive). */
    List<HallBookingDTO> getBookingsByStatus(String status);
}
