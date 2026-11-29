-- ========================================================
-- Database Creation Script for Product Management System
-- Database: product_management_db
-- Table: Products
-- ========================================================

CREATE DATABASE IF NOT EXISTS product_management_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE product_management_db;

-- Drop table if already exists
DROP TABLE IF EXISTS Products;

-- Create Products table
CREATE TABLE Products (
    ProductID INT NOT NULL AUTO_INCREMENT,
    ProductName VARCHAR(100) NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    Quantity INT NOT NULL,
    PRIMARY KEY (ProductID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample Seed Data (optional initial data)
INSERT INTO Products (ProductName, Category, Price, Quantity) VALUES
('Dell XPS 15 Laptop', 'Electronics', 1499.99, 12),
('Wireless Noise-Canceling Headphones', 'Electronics', 199.99, 4),
('Ergonomic Office Chair', 'Furniture', 249.50, 7),
('Mechanical Gaming Keyboard', 'Electronics', 89.99, 18),
('Stainless Steel Water Bottle', 'Fitness', 24.99, 0),
('USB-C Multiport Adapter', 'Electronics', 39.99, 2),
('Standing Desk Converter', 'Furniture', 189.00, 5),
('Yoga Fitness Mat', 'Fitness', 29.95, 25);
