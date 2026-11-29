package com.example.productmanagement.dto;

import java.math.BigDecimal;

public class ProductResponseDTO {

    private Integer productId;
    private String productName;
    private String category;
    private BigDecimal price;
    private Integer quantity;
    private String stockStatus;

    public ProductResponseDTO() {
    }

    public ProductResponseDTO(Integer productId, String productName, String category, BigDecimal price, Integer quantity, String stockStatus) {
        this.productId = productId;
        this.productName = productName;
        this.category = category;
        this.price = price;
        this.quantity = quantity;
        this.stockStatus = stockStatus;
    }

    public Integer getProductId() {
        return productId;
    }

    public void setProductId(Integer productId) {
        this.productId = productId;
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

    public String getStockStatus() {
        return stockStatus;
    }

    public void setStockStatus(String stockStatus) {
        this.stockStatus = stockStatus;
    }
}
