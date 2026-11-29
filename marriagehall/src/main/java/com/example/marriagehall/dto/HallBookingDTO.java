package com.example.marriagehall.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

/**
 * Data Transfer Object (DTO) for Marriage Hall Booking.
 * Used for transferring data between client and REST API.
 * Contains Bean Validation annotations to enforce server-side validation.
 */
public class HallBookingDTO {

    private Integer bookingID;

    @NotBlank(message = "Customer name is required and cannot be empty.")
    private String customerName;

    @NotBlank(message = "Hall name is required and cannot be empty.")
    private String hallName;

    @NotNull(message = "Event date is required.")
    @Future(message = "Event date must be a future date. Past and current dates are not allowed.")
    private LocalDate eventDate;

    @NotNull(message = "Hall capacity is required.")
    @Min(value = 51, message = "Hall capacity must be greater than 50.")
    private Integer hallCapacity;

    @NotNull(message = "Rent amount is required.")
    @DecimalMin(value = "0.01", inclusive = true, message = "Rent amount must be greater than zero.")
    private BigDecimal rentAmount;

    @NotBlank(message = "Booking status is required.")
    @Pattern(regexp = "^(?i)(CONFIRMED|PENDING|CANCELLED)$", message = "Booking status must be CONFIRMED, PENDING, or CANCELLED.")
    private String bookingStatus;

    // ===================== Constructors =====================

    /** Default no-argument constructor. */
    public HallBookingDTO() {
    }

    /** All-argument constructor. */
    public HallBookingDTO(Integer bookingID, String customerName, String hallName,
                          LocalDate eventDate, Integer hallCapacity,
                          BigDecimal rentAmount, String bookingStatus) {
        this.bookingID = bookingID;
        this.customerName = customerName;
        this.hallName = hallName;
        this.eventDate = eventDate;
        this.hallCapacity = hallCapacity;
        this.rentAmount = rentAmount;
        this.bookingStatus = bookingStatus;
    }

    // ===================== Getters and Setters =====================

    public Integer getBookingID() {
        return bookingID;
    }

    public void setBookingID(Integer bookingID) {
        this.bookingID = bookingID;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getHallName() {
        return hallName;
    }

    public void setHallName(String hallName) {
        this.hallName = hallName;
    }

    public LocalDate getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDate eventDate) {
        this.eventDate = eventDate;
    }

    public Integer getHallCapacity() {
        return hallCapacity;
    }

    public void setHallCapacity(Integer hallCapacity) {
        this.hallCapacity = hallCapacity;
    }

    public BigDecimal getRentAmount() {
        return rentAmount;
    }

    public void setRentAmount(BigDecimal rentAmount) {
        this.rentAmount = rentAmount;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public void setBookingStatus(String bookingStatus) {
        this.bookingStatus = bookingStatus;
    }

    // ===================== toString =====================

    @Override
    public String toString() {
        return "HallBookingDTO{" +
                "bookingID=" + bookingID +
                ", customerName='" + customerName + '\'' +
                ", hallName='" + hallName + '\'' +
                ", eventDate=" + eventDate +
                ", hallCapacity=" + hallCapacity +
                ", rentAmount=" + rentAmount +
                ", bookingStatus='" + bookingStatus + '\'' +
                '}';
    }
}
