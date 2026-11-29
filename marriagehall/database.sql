-- =============================================================
--  Marriage Hall Booking Management System
--  Database Setup Script
--  Alva's Institute of Engineering and Technology
-- =============================================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS marriage_hall_db;

-- Step 2: Select the database
USE marriage_hall_db;

-- Step 3: Create the marriage_hall_bookings table
CREATE TABLE IF NOT EXISTS marriage_hall_bookings (
    BookingID      INT            PRIMARY KEY AUTO_INCREMENT,
    CustomerName   VARCHAR(100)   NOT NULL,
    HallName       VARCHAR(100)   NOT NULL,
    EventDate      DATE           NOT NULL,
    HallCapacity   INT            NOT NULL,
    RentAmount     DECIMAL(10,2)  NOT NULL,
    BookingStatus  VARCHAR(20)    NOT NULL
);

-- Step 4: (Optional) Insert sample data for testing
INSERT INTO marriage_hall_bookings (CustomerName, HallName, EventDate, HallCapacity, RentAmount, BookingStatus)
VALUES
    ('Harshitha',    'Royal Palace Hall',     '2027-05-15', 300, 75000.00,  'CONFIRMED'),
    ('Ravi Kumar',   'Grand Celebration Hall','2027-06-20', 500, 120000.00, 'PENDING'),
    ('Priya Sharma', 'Lotus Convention Center','2027-07-10', 200, 50000.00,  'CONFIRMED'),
    ('Arun Reddy',   'Diamond Banquet Hall',  '2027-08-25', 150, 35000.00,  'PENDING'),
    ('Sneha Patil',  'Royal Palace Hall',     '2027-09-05', 300, 75000.00,  'CANCELLED');

-- Step 5: Verify the data
SELECT * FROM marriage_hall_bookings;
