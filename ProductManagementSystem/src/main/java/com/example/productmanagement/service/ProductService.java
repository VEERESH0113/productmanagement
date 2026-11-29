package com.example.productmanagement.service;

import com.example.productmanagement.dto.ProductRequestDTO;
import com.example.productmanagement.dto.ProductResponseDTO;

import java.math.BigDecimal;
import java.util.List;

public interface ProductService {

    ProductResponseDTO addProduct(ProductRequestDTO requestDTO);

    List<ProductResponseDTO> getAllProducts();

    ProductResponseDTO getProductById(Integer productId);

    ProductResponseDTO updateProduct(Integer productId, ProductRequestDTO requestDTO);

    void deleteProduct(Integer productId);

    List<ProductResponseDTO> filterByPrice(BigDecimal minPrice);

    List<ProductResponseDTO> filterByCategory(String category);

    List<ProductResponseDTO> getTopStockProducts(int limit);
}
