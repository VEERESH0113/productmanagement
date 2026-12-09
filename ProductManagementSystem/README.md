# Product Management System

A full-stack, enterprise-grade **Product Management System** developed from scratch using **Java 21**, **Spring Boot 3**, **Spring Data JPA**, **Hibernate**, **MySQL 8**, and a responsive **Bootstrap 5** frontend with pure JavaScript (Fetch API, async/await).

---

## 🚀 Key Features

- **Four-Layer Architecture**: Clean separation across Presentation, Business, Persistence, and Database layers.
- **DTO-Based Data Transfer**: Encapsulated data contracts between frontend and backend (`ProductRequestDTO` & `ProductResponseDTO`).
- **Dynamic Stock Status Calculation**:
  - Quantity = `0` &rarr; `<span class="badge bg-danger">Out of Stock</span>`
  - Quantity `1 - 4` &rarr; `<span class="badge bg-warning text-dark">Low Stock</span>`
  - Quantity `5+` &rarr; `<span class="badge bg-success">In Stock</span>`
- **Dynamic Dashboard Statistics**:
  - Real-time aggregation of **Total Products**, **Total Inventory**, **Low Stock Items**, and **Out of Stock Items**.
- **Interactive Reports & Filters**:
  - Filter products by **Minimum Price** (`/reports/price?minPrice=100`)
  - Filter products by **Category** (case-insensitive: `/reports/category?category=Electronics`)
  - Fetch **Top Stock Products** ordered descending by quantity using Spring Data JPA pagination (`/reports/top-stock?limit=5`)
- **Robust Validation**: Dual-layer validation (frontend interactive checks + backend `@Valid`, `@NotBlank`, `@Size`, `@NotNull`, `@DecimalMin`, `@Min`).
- **Global Error Handling**: `@RestControllerAdvice` converting validation, constraint, not-found, and database errors into structured JSON error payloads with RFC 7807 compliance.
- **Modern Responsive Dashboard**: Bootstrap 5 cards, sticky navigation, action buttons, modals for add/edit operations, and alert notifications.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Language** | Java 21 (LTS) |
| **Framework** | Spring Boot 3.2.5 |
| **Persistence / ORM** | Spring Data JPA, Hibernate ORM |
| **Validation** | Jakarta Bean Validation / Hibernate Validator |
| **Database** | MySQL 8.0 |
| **Frontend UI** | HTML5, CSS3, Bootstrap 5.3.3, Bootstrap Icons |
| **Client Scripts** | Vanilla JavaScript (ES6+), Fetch API, Async/Await |
| **Build Tool** | Apache Maven 3.9+ |

---

## 📂 Project Structure

```text
ProductManagementSystem/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/productmanagement/
│   │   │       ├── controller/
│   │   │       │   └── ProductController.java
│   │   │       ├── service/
│   │   │       │   ├── ProductService.java
│   │   │       │   └── impl/
│   │   │       │       └── ProductServiceImpl.java
│   │   │       ├── repository/
│   │   │       │   └── ProductRepository.java
│   │   │       ├── entity/
│   │   │       │   └── Product.java
│   │   │       ├── dto/
│   │   │       │   ├── ProductRequestDTO.java
│   │   │       │   └── ProductResponseDTO.java
│   │   │       ├── exception/
│   │   │       │   ├── ResourceNotFoundException.java
│   │   │       │   ├── ErrorResponse.java
│   │   │       │   └── GlobalExceptionHandler.java
│   │   │       └── ProductManagementApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── css/
│   │       │   │   └── style.css
│   │       │   └── js/
│   │       │       └── app.js
│   │       │
│   │       └── application.properties
│   │
│   └── test/
│       └── java/
│           └── com/example/productmanagement/
│               └── ProductManagementApplicationTests.java
│
├── database.sql
├── pom.xml
├── .gitignore
└── README.md
```

---

## 🗄️ Database Setup

The database schema and initial seed data are provided in `database.sql`.

### MySQL Table Definition:
```sql
CREATE DATABASE IF NOT EXISTS product_management_db;
USE product_management_db;

CREATE TABLE Products (
    ProductID INT NOT NULL AUTO_INCREMENT,
    ProductName VARCHAR(100) NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    Quantity INT NOT NULL,
    PRIMARY KEY (ProductID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Import database script:
```bash
mysql -u root -p < database.sql
```

---

## ⚙️ Configuration (`application.properties`)

The application supports credential injection via environment variables or fallback values:

```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/product_management_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:root}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
spring.jpa.hibernate.naming.implicit-strategy=org.hibernate.boot.model.naming.ImplicitNamingStrategyLegacyJpaImpl

spring.web.resources.static-locations=classpath:/static/
```

You can set custom database credentials at runtime:
```bash
export DB_USERNAME=your_username
export DB_PASSWORD=your_password
```
or pass them via JVM arguments:
```bash
java -jar target/ProductManagementSystem-1.0.0.jar --spring.datasource.username=your_user --spring.datasource.password=your_pass
```

---

## 📡 REST API Reference

Base URL: `http://localhost:8080/api/v1/products`

| HTTP Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `POST` | `/api/v1/products` | Create a new product | `201 Created` |
| `GET` | `/api/v1/products` | Retrieve all products | `200 OK` |
| `GET` | `/api/v1/products/{productId}` | Retrieve single product by ID | `200 OK` / `404 Not Found` |
| `PUT` | `/api/v1/products/{productId}` | Update existing product by ID | `200 OK` / `404 Not Found` |
| `DELETE` | `/api/v1/products/{productId}` | Delete product by ID | `204 No Content` / `404 Not Found` |
| `GET` | `/api/v1/products/reports/price?minPrice=100` | Filter products with price &ge; `minPrice` | `200 OK` |
| `GET` | `/api/v1/products/reports/category?category=Electronics` | Filter products by category (case-insensitive) | `200 OK` |
| `GET` | `/api/v1/products/reports/top-stock?limit=5` | Get top `N` highest stocked products | `200 OK` |

### Sample JSON Payloads

#### Create / Update Request (`POST` / `PUT`):
```json
{
  "productName": "Ergonomic Mechanical Keyboard",
  "category": "Electronics",
  "price": 129.99,
  "quantity": 15
}
```

#### Response (`200 OK` / `201 Created`):
```json
{
  "productId": 1,
  "productName": "Ergonomic Mechanical Keyboard",
  "category": "Electronics",
  "price": 129.99,
  "quantity": 15,
  "stockStatus": "In Stock"
}
```

#### Validation Error Response (`400 Bad Request`):
```json
{
  "timestamp": "2026-11-29 16:19:45",
  "status": 400,
  "error": "Validation Failed",
  "message": "Input validation failed for one or more fields.",
  "path": "/api/v1/products",
  "fieldErrors": {
    "productName": "Product name must not be empty.",
    "price": "Price must be greater than 0.00.",
    "quantity": "Quantity must be greater than or equal to 0."
  }
}
```

---

## 💻 Running the Application

### Prerequisites:
- Java Development Kit (JDK) 21 installed and configured (`JAVA_HOME`).
- MySQL 8.0 server running.
- Maven 3.8+ (or use the included wrapper).

### 1. Build and Test:
```bash
cd ProductManagementSystem
mvn clean test
```

### 2. Package Executable JAR:
```bash
mvn clean package
```

### 3. Run Application:
```bash
java -jar target/ProductManagementSystem-1.0.0.jar
```
Or with Maven Spring Boot Plugin:
```bash
mvn spring-boot:run
```

### 4. Access Dashboard:
Open your browser and navigate to:
```text
http://localhost:8080/
```

---

## 🧪 Testing Verification Summary

- **Automated Tests**: JUnit 5 integration tests (`ProductManagementApplicationTests`) verify context loading, CRUD operations, low-stock/out-of-stock transitions, and derived query repository methods against MySQL 8.
- **Manual Endpoint Verification**:
  - `POST` / `GET` / `PUT` / `DELETE` confirmed with live HTTP status codes (`201`, `200`, `204`).
  - Report filters validated: price filtering, category case-insensitivity, and top-stock descending pagination.
  - Validation failures confirmed returning HTTP `400` with clear field errors.
  - Non-existent resource lookups confirmed returning HTTP `404`.
  - Frontend responsiveness, modal operations, real-time alert banners, and dynamic dashboard card updates confirmed on Chrome / modern browsers.








<img width="1917" height="790" alt="image" src="https://github.com/user-attachments/assets/b31e4e29-9836-4b3e-a855-21cca1f7f5da" />
project URL: "https://glistening-passion-production-be352bcc.up.railway.app/"
