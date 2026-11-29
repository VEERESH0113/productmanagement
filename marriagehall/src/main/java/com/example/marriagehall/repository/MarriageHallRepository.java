package com.example.marriagehall.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.marriagehall.entity.MarriageHallBooking;

/**
 * Repository interface for MarriageHallBooking entity.
 * Extends JpaRepository to get built-in CRUD operations.
 * Contains derived query methods and a custom JPQL query for conflict checking.
 */
@Repository
public interface MarriageHallRepository extends JpaRepository<MarriageHallBooking, Integer> {

    // ==================== Derived Query Methods ====================

    /**
     * Find all bookings whose event date falls between the given start and end dates (inclusive).
     * Used for the Date Range Report.
     */
    List<MarriageHallBooking> findByEventDateBetween(LocalDate start, LocalDate end);

    /**
     * Find all bookings whose hall capacity is greater than or equal to the given minimum.
     * Used for the Capacity Report.
     */
    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(Integer capacity);

    /**
     * Find all bookings matching the given booking status (case-insensitive).
     * Used for the Status Report.
     */
    List<MarriageHallBooking> findByBookingStatusIgnoreCase(String status);

    // ==================== Custom Query for Double-Booking Check ====================

    /**
     * Check whether a conflicting (non-CANCELLED) booking exists for the same hall on the same date.
     * During updates, the current booking's own ID is excluded from the check.
     *
     * @param hallName  the hall name to check (compared case-insensitively via LOWER)
     * @param eventDate the event date to check
     * @param bookingID the current booking ID to exclude (pass 0 or any non-existing ID for new bookings)
     * @return list of conflicting bookings (empty if no conflict)
     */
    @Query("SELECT b FROM MarriageHallBooking b " +
           "WHERE LOWER(b.hallName) = LOWER(:hallName) " +
           "AND b.eventDate = :eventDate " +
           "AND UPPER(b.bookingStatus) <> 'CANCELLED' " +
           "AND b.bookingID <> :bookingID")
    List<MarriageHallBooking> findConflictingBookings(
            @Param("hallName") String hallName,
            @Param("eventDate") LocalDate eventDate,
            @Param("bookingID") Integer bookingID);
}
