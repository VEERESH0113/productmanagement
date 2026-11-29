# 💒 Marriage Hall Booking Management System

> **Alva's Institute of Engineering and Technology (AIET)**  
> **Course:** Spring Boot Mini Project / Full-Stack Web Development  
> **Evaluation Criteria:** 30 Marks Assessment Rubric (6 Sections &times; 5 Marks — Outstanding Grade 80–100%)

---

## 📋 Table of Contents
1. [Project Overview](#-project-overview)
2. [Project Objectives](#-project-objectives)
3. [Technology Stack](#-technology-stack)
4. [Four-Layer Architecture](#-four-layer-architecture)
5. [Directory & Project Structure](#-directory--project-structure)
6. [Database Setup & MySQL Script](#-database-setup--mysql-script)
7. [Application Configuration](#-application-configuration)
8. [Eclipse IDE Import & Execution Guide](#-eclipse-ide-import--execution-guide)
9. [REST API Documentation (All 8 Endpoints)](#-rest-api-documentation)
10. [Client-Side & Server-Side Validations](#-validations--business-rules)
11. [Double-Booking Conflict Prevention Algorithm](#-double-booking-prevention)
12. [Postman Testing & Validation Test Suite](#-postman-testing-guide)
13. [Frontend & Database Screenshots](#-visual-demonstrations)
14. [Comprehensive Viva Questions & Answers](#-viva-preparation-guide)

---

## 🌟 Project Overview
The **Marriage Hall Booking Management System** is an enterprise-grade, beginner-friendly full-stack application built to streamline marriage hall reservations, prevent scheduling conflicts, validate guest capacities and tariffs, and provide analytical reporting. 

The application utilizes **Java 21**, **Spring Boot 3.2.5**, **Spring Data JPA**, **Hibernate ORM**, **MySQL**, and modern **Bootstrap 5 / HTML5 / ES6 JavaScript** with asynchronous Fetch API architecture.

---

## 🎯 Project Objectives
- **Zero Double-Booking Guarantee:** Prohibit concurrent active reservations for the same hall on the same event date while accommodating cancellations and update operations.
- **Strict Multi-Layer Validation:** Enforce constraints on both the client (HTML5, Bootstrap, JS) and server (`jakarta.validation`, `@Valid`, Service-layer rules).
- **Decoupled 4-Layer Architecture:** Isolate responsibilities across Presentation, Service, Persistence, and Database layers using DTOs and Constructor Dependency Injection.
- **Real-Time Dynamic Reporting:** Generate analytical insights using `URLSearchParams` for Date Ranges, Hall Capacities, and Booking Statuses.

---

## 💻 Technology Stack

| Layer | Component | Version / Library |
|---|---|---|
| **Backend Framework** | Spring Boot | 3.2.5 |
| **Language** | Java | JDK 21 |
| **Persistence / ORM** | Spring Data JPA / Hibernate | 6.x |
| **Validation** | Jakarta Bean Validation | Hibernate Validator |
| **Relational Database** | MySQL Server | 8.0+ |
| **Build Automation** | Apache Maven | 3.9+ |
| **Frontend Markup** | HTML5 Semantic Elements | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` |
| **Styling & UI** | CSS3 & Bootstrap 5 | 5.3.2 with Purple, White & Gold theme |
| **Client Scripting** | Vanilla JavaScript | ES6+ (`async`/`await`, `Promises`, `URLSearchParams`, Fetch API) |
| **Development IDE** | Eclipse IDE for Java Developers | 2023 / 2024+ |

---

## 🏛️ Four-Layer Architecture

```
   ┌────────────────────────────────────────────────────────┐
   │               CLIENT BROWSER (UI Layer)               │
   │  HTML5 + CSS3 + Bootstrap 5 + JavaScript (Fetch API)  │
   └───────────────────────────▲────────────────────────────┘
                               │ HTTP / JSON
   ┌───────────────────────────▼────────────────────────────┐
   │        LAYER 1: PRESENTATION (REST Controller)         │
   │     MarriageHallController.java | HallBookingDTO       │
   └───────────────────────────▲────────────────────────────┘
                               │ DTO Transfer / Constructor DI
   ┌───────────────────────────▼────────────────────────────┐
   │          LAYER 2: BUSINESS LOGIC (Service)             │
   │  MarriageHallService.java | MarriageHallServiceImpl   │
   │  (Business Rules, Validations, Conflict Detection)     │
   └───────────────────────────▲────────────────────────────┘
                               │ Entity Conversion
   ┌───────────────────────────▼────────────────────────────┐
   │           LAYER 3: PERSISTENCE (Repository)            │
   │  MarriageHallRepository.java | MarriageHallBooking.java│
   │  (Spring Data JPA, JPQL Conflict Query, Hibernate)     │
   └───────────────────────────▲────────────────────────────┘
                               │ JDBC / SQL
   ┌───────────────────────────▼────────────────────────────┐
   │             LAYER 4: DATABASE (MySQL)                  │
   │   marriage_hall_db  ->  marriage_hall_bookings         │
   └────────────────────────────────────────────────────────┘
```

1. **Presentation Layer (Layer 1):** `MarriageHallController.java` exposes RESTful endpoints, accepts `HallBookingDTO` with `@Valid`, maps HTTP status codes (`200`, `201`, `204`, `400`, `404`, `409`), and delegates to the Service.
2. **Business Logic Layer (Layer 2):** `MarriageHallServiceImpl.java` validates dates, capacities, tariffs, statuses, and coordinates entity-to-DTO mappings and double-booking checks.
3. **Persistence Layer (Layer 3):** `MarriageHallRepository.java` extends `JpaRepository<MarriageHallBooking, Integer>` with derived queries and JPQL conflict verification queries.
4. **Database Layer (Layer 4):** Persistent MySQL storage within `marriage_hall_db` under the table `marriage_hall_bookings`.

---

## 📂 Directory & Project Structure

```
MarriageHallBooking/
├── pom.xml                                      # Maven Dependencies & Configuration
├── database.sql                                 # MySQL Table & Sample Data Setup Script
├── README.md                                    # Comprehensive Project Documentation
│
├── src/main/java/com/example/marriagehall/
│   ├── MarriageHallApplication.java             # Spring Boot Main Entry Point
│   │
│   ├── controller/
│   │   └── MarriageHallController.java          # REST API Presentation Controller
│   │
│   ├── dto/
│   │   └── HallBookingDTO.java                  # Validated Data Transfer Object
│   │
│   ├── entity/
│   │   └── MarriageHallBooking.java             # JPA Entity mapped to MySQL
│   │
│   ├── repository/
│   │   └── MarriageHallRepository.java          # Spring Data JPA Repository
│   │
│   ├── service/
│   │   ├── MarriageHallService.java             # Service Layer Interface
│   │   └── MarriageHallServiceImpl.java         # Business Validation Implementation
│   │
│   └── exception/
│       ├── GlobalExceptionHandler.java          # @RestControllerAdvice Error Handler
│       ├── ResourceNotFoundException.java       # Custom 404 Exception
│       └── BookingConflictException.java        # Custom 409 Conflict Exception
│
└── src/main/resources/
    ├── application.properties                   # MySQL Connection & JPA Configuration
    └── static/
        ├── index.html                           # Semantic HTML5 & Bootstrap 5 Dashboard
        ├── css/
        │   └── style.css                        # Elegant Purple, White & Gold CSS
        └── js/
            ├── app.js                           # Modern async/await & Fetch API Controller
            └── script.js                        # Backward-Compatible Script Wrapper
```

---

## 🗄️ Database Setup & MySQL Script

Execute the following script in **MySQL Workbench** or command line:

```sql
-- Step 1: Create Database
CREATE DATABASE IF NOT EXISTS marriage_hall_db;
USE marriage_hall_db;

-- Step 2: Create Table
CREATE TABLE IF NOT EXISTS marriage_hall_bookings (
    BookingID      INT            PRIMARY KEY AUTO_INCREMENT,
    CustomerName   VARCHAR(100)   NOT NULL,
    HallName       VARCHAR(100)   NOT NULL,
    EventDate      DATE           NOT NULL,
    HallCapacity   INT            NOT NULL,
    RentAmount     DECIMAL(10,2)  NOT NULL,
    BookingStatus  VARCHAR(20)    NOT NULL
);

-- Step 3: Insert Initial College Demonstration Data
INSERT INTO marriage_hall_bookings (CustomerName, HallName, EventDate, HallCapacity, RentAmount, BookingStatus)
VALUES
    ('Harshitha Shenoy', 'Royal Palace Hall',      '2027-05-15', 300, 75000.00,  'CONFIRMED'),
    ('Ravi Kumar',       'Grand Celebration Hall', '2027-06-20', 500, 120000.00, 'PENDING'),
    ('Priya Sharma',     'Lotus Convention Center','2027-07-10', 200, 50000.00,  'CONFIRMED'),
    ('Arun Reddy',       'Diamond Banquet Hall',   '2027-08-25', 150, 35000.00,  'PENDING'),
    ('Sneha Patil',      'Royal Palace Hall',      '2027-09-05', 300, 75000.00,  'CANCELLED');

-- Step 4: Verify Table Persistence
SELECT * FROM marriage_hall_bookings;
```

---

## ⚙️ Application Configuration
File: `src/main/resources/application.properties`

```properties
# Application Details
spring.application.name=Marriage Hall Booking Management System

# MySQL Datasource (Replace password with your local credentials)
spring.datasource.url=jdbc:mysql://localhost:3306/marriage_hall_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# Hibernate & JPA Properties
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# Server Port
server.port=8080
```

---

## 🚀 Eclipse IDE Import & Execution Guide

1. **Launch Eclipse IDE for Enterprise Java Developers**.
2. Click **File** &rarr; **Import...** &rarr; **Maven** &rarr; **Existing Maven Projects** &rarr; **Next**.
3. Browse to `MarriageHallBooking` root folder and ensure `pom.xml` is checked, then click **Finish**.
4. Configure MySQL Password in `src/main/resources/application.properties`.
5. Right-click on project &rarr; **Maven** &rarr; **Update Project...** (or press `Alt + F5`).
6. Locate `MarriageHallApplication.java` under `src/main/java/com/example/marriagehall/`.
7. Right-click &rarr; **Run As** &rarr; **Spring Boot App** (or **Java Application**).
8. Verify Tomcat server starts on port `8080` in the Eclipse console.
9. Open your web browser and navigate to: **`http://localhost:8080`**.

---

## 📡 REST API Documentation

### 1. Add Booking
- **Method:** `POST`
- **URL:** `/api/v1/hall-bookings`
- **Headers:** `Content-Type: application/json`
- **Status:** `201 Created`
- **Request Body:**
```json
{
  "customerName": "Harshitha Shenoy",
  "hallName": "Royal Palace Hall",
  "eventDate": "2027-05-15",
  "hallCapacity": 300,
  "rentAmount": 75000.00,
  "bookingStatus": "CONFIRMED"
}
```

### 2. Display All Bookings
- **Method:** `GET`
- **URL:** `/api/v1/hall-bookings`
- **Status:** `200 OK`

### 3. Get Booking by ID
- **Method:** `GET`
- **URL:** `/api/v1/hall-bookings/{id}`
- **Status:** `200 OK` (or `404 Not Found`)

### 4. Update Booking
- **Method:** `PUT`
- **URL:** `/api/v1/hall-bookings/{id}`
- **Status:** `200 OK`

### 5. Cancel Booking
- **Method:** `DELETE`
- **URL:** `/api/v1/hall-bookings/{id}`
- **Status:** `204 No Content`

### 6. Date Range Report
- **Method:** `GET`
- **URL:** `/api/v1/hall-bookings/reports/dates?start=2027-01-01&end=2027-12-31`
- **Status:** `200 OK`

### 7. Capacity Report
- **Method:** `GET`
- **URL:** `/api/v1/hall-bookings/reports/capacity?minCapacity=250`
- **Status:** `200 OK`

### 8. Status Report
- **Method:** `GET`
- **URL:** `/api/v1/hall-bookings/reports/status?status=CONFIRMED`
- **Status:** `200 OK`

---

## 🛡️ Validations & Business Rules

| Field | Rule | Annotation / Check | HTTP Error |
|---|---|---|---|
| **Customer Name** | Cannot be null or blank | `@NotBlank` | `400 Bad Request` |
| **Hall Name** | Cannot be null or blank | `@NotBlank` | `400 Bad Request` |
| **Event Date** | Must strictly be in the future (today & past rejected) | `@NotNull`, `@Future` | `400 Bad Request` |
| **Hall Capacity** | Must be greater than 50 | `@NotNull`, `@Min(51)` | `400 Bad Request` |
| **Rent Amount** | Must be strictly greater than 0 | `@NotNull`, `@DecimalMin("0.01")` | `400 Bad Request` |
| **Booking Status** | Must be `CONFIRMED`, `PENDING`, or `CANCELLED` | `@Pattern` (case-insensitive) | `400 Bad Request` |
| **Double Booking** | Cannot double book same hall on same date (unless cancelled) | Custom JPQL Query | `409 Conflict` |
| **Missing Resource** | Requested booking ID not present in DB | `.orElseThrow(ResourceNotFoundException)` | `404 Not Found` |

---

## 🔒 Double-Booking Prevention

Double-booking conflicts are resolved using custom JPQL logic executed before save/update operations:

```java
@Query("SELECT b FROM MarriageHallBooking b " +
       "WHERE LOWER(b.hallName) = LOWER(:hallName) " +
       "AND b.eventDate = :eventDate " +
       "AND UPPER(b.bookingStatus) <> 'CANCELLED' " +
       "AND b.bookingID <> :bookingID")
List<MarriageHallBooking> findConflictingBookings(
        @Param("hallName") String hallName,
        @Param("eventDate") LocalDate eventDate,
        @Param("bookingID") Integer bookingID);
```

**Key Features:**
1. Case-insensitive comparison of hall names (`LOWER()`).
2. Existing bookings marked as `CANCELLED` do not block a new booking.
3. When updating, the record's own `bookingID` is excluded so other fields can be updated without triggering a false conflict.

---

## 🧪 Postman Testing Guide

### 7 Mandatory Negative Validation Test Cases

| Test Case | Method | URL & Payload Trigger | Expected Status |
|---|---|---|---|
| **TC-1: Empty Customer Name** | POST | `"customerName": ""` | `400 Bad Request` |
| **TC-2: Past Event Date** | POST | `"eventDate": "2020-01-01"` | `400 Bad Request` |
| **TC-3: Capacity &le; 50** | POST | `"hallCapacity": 50` | `400 Bad Request` |
| **TC-4: Rent Amount = 0** | POST | `"rentAmount": 0.00` | `400 Bad Request` |
| **TC-5: Invalid Status** | POST | `"bookingStatus": "RESERVED"` | `400 Bad Request` |
| **TC-6: Duplicate Booking Conflict** | POST | Same hall + date as active booking | `409 Conflict` |
| **TC-7: Unknown Booking ID** | GET | `/api/v1/hall-bookings/99999` | `404 Not Found` |

---

## 📸 Visual Demonstrations

### Frontend UI Dashboard
- Responsive dashboard cards showing Total, Confirmed, Pending, and Cancelled counts.
- Add/Edit form with client-side feedback.
- All bookings table with color-coded status badges and action buttons.
- Report filters with date picker and dropdown selections.

### Database Verification
- Records verified in MySQL table `marriage_hall_bookings` using MySQL Workbench.

---

## 🎓 Viva Preparation Guide

1. **What is Spring Boot and why is it preferred over traditional Spring?**  
   *Answer:* Spring Boot eliminates boilerplate XML configuration, provides pre-configured starter dependencies, and includes an embedded Tomcat server for immediate execution.

2. **Explain the 4-layer architecture used in this project.**  
   *Answer:*  
   - **Presentation Layer (Controller):** Handles HTTP requests and responses.  
   - **Business Logic Layer (Service):** Enforces rules, validations, and conflict checks.  
   - **Persistence Layer (Repository/Entity):** Manages database operations via JPA.  
   - **Database Layer (MySQL):** Stores records permanently.

3. **Why do we use DTOs instead of passing Entities directly to controllers?**  
   *Answer:* DTOs prevent exposing internal database structures, allow custom validation annotations, avoid circular serialization issues, and decouple API contracts from database schemas.

4. **Why is Constructor Injection preferred over `@Autowired` field injection?**  
   *Answer:* Constructor injection ensures dependencies are immutable (`final`), facilitates easier unit testing without reflection, and prevents `NullPointerException` during bean initialization.

5. **How does the system prevent double-booking?**  
   *Answer:* The service queries the repository using a custom JPQL query checking for matching hall names (case-insensitive) and event dates where the status is not `CANCELLED`. During updates, the current booking's ID is excluded. If a match exists, a `BookingConflictException` (HTTP 409) is thrown.

---
**Prepared for Alva's Institute of Engineering and Technology (AIET)**
