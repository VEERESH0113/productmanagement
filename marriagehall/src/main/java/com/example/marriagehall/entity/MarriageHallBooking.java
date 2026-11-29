package com.example.marriagehall.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Entity class representing a Marriage Hall Booking record in the database.
 * Maps to the "marriage_hall_bookings" table in MySQL.
 */
@Entity
@Table(name = "marriage_hall_bookings")
public class MarriageHallBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "BookingID")
    private Integer bookingID;

    @Column(name = "CustomerName", nullable = false, length = 100)
    private String customerName;

    @Column(name = "HallName", nullable = false, length = 100)
    private String hallName;

    @Column(name = "EventDate", nullable = false)
    private LocalDate eventDate;

    @Column(name = "HallCapacity", nullable = false)
    private Integer hallCapacity;

    @Column(name = "RentAmount", nullable = false, precision = 10, scale = 2)
    private BigDecimal rentAmount;

    @Column(name = "BookingStatus", nullable = false, length = 20)
    private String bookingStatus;

    // ===================== Constructors =====================

    /** Default no-argument constructor (required by JPA). */
    public MarriageHallBooking() {
    }

    /** All-argument constructor for convenience. */
    public MarriageHallBooking(Integer bookingID, String customerName, String hallName,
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
        return "MarriageHallBooking{" +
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
