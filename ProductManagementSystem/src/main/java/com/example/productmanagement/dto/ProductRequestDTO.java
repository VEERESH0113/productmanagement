package com.example.productmanagement.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public class ProductRequestDTO {

    @NotBlank(message = "Product name must not be empty.")
    @Size(max = 100, message = "Product name cannot exceed 100 characters.")
    private String productName;

    @NotBlank(message = "Category must not be empty.")
    @Size(max = 50, message = "Category cannot exceed 50 characters.")
    private String category;

    @NotNull(message = "Price is required.")
    @DecimalMin(value = "0.01", inclusive = true, message = "Price must be greater than 0.00.")
    private BigDecimal price;

    @NotNull(message = "Quantity is required.")
    @Min(value = 0, message = "Quantity must be greater than or equal to 0.")
    private Integer quantity;

    public ProductRequestDTO() {
    }

    public ProductRequestDTO(String productName, String category, BigDecimal price, Integer quantity) {
        this.productName = productName;
        this.category = category;
        this.price = price;
        this.quantity = quantity;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
