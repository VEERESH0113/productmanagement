package com.example.productmanagement.service.impl;

import com.example.productmanagement.dto.ProductRequestDTO;
import com.example.productmanagement.dto.ProductResponseDTO;
import com.example.productmanagement.entity.Product;
import com.example.productmanagement.exception.ResourceNotFoundException;
import com.example.productmanagement.repository.ProductRepository;
import com.example.productmanagement.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private static final int DEFAULT_LOW_STOCK_THRESHOLD = 5;

    private final ProductRepository productRepository;

    @Autowired
    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public ProductResponseDTO addProduct(ProductRequestDTO requestDTO) {
        Product product = new Product(
                requestDTO.getProductName().trim(),
                requestDTO.getCategory().trim(),
                requestDTO.getPrice(),
                requestDTO.getQuantity()
        );
        Product savedProduct = productRepository.save(product);
        return mapToResponseDTO(savedProduct);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponseDTO getProductById(Integer productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));
        return mapToResponseDTO(product);
    }

    @Override
    public ProductResponseDTO updateProduct(Integer productId, ProductRequestDTO requestDTO) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        product.setProductName(requestDTO.getProductName().trim());
        product.setCategory(requestDTO.getCategory().trim());
        product.setPrice(requestDTO.getPrice());
        product.setQuantity(requestDTO.getQuantity());

        Product updatedProduct = productRepository.save(product);
        return mapToResponseDTO(updatedProduct);
    }

    @Override
    public void deleteProduct(Integer productId) {
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Product not found with ID: " + productId);
        }
        productRepository.deleteById(productId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> filterByPrice(BigDecimal minPrice) {
        if (minPrice == null || minPrice.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Minimum price must be greater than or equal to 0.00.");
        }
        return productRepository.findByPriceGreaterThanEqual(minPrice)
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> filterByCategory(String category) {
        if (category == null || category.trim().isEmpty()) {
            throw new IllegalArgumentException("Category parameter must not be empty.");
        }
        return productRepository.findByCategoryIgnoreCase(category.trim())
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getTopStockProducts(int limit) {
        int safeLimit = limit > 0 ? limit : 5;
        Pageable pageable = PageRequest.of(0, safeLimit);
        return productRepository.findByOrderByQuantityDesc(pageable)
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    /**
     * Compute Stock Status based on business logic:
     * - Quantity = 0 -> "Out of Stock"
     * - Quantity from 1 to 4 -> "Low Stock"
     * - Quantity 5 or above -> "In Stock"
     */
    private String determineStockStatus(int quantity) {
        if (quantity == 0) {
            return "Out of Stock";
        } else if (quantity < DEFAULT_LOW_STOCK_THRESHOLD) {
            return "Low Stock";
        } else {
            return "In Stock";
        }
    }

    /**
     * Map Entity to ProductResponseDTO
     */
    private ProductResponseDTO mapToResponseDTO(Product product) {
        return new ProductResponseDTO(
                product.getProductId(),
                product.getProductName(),
                product.getCategory(),
                product.getPrice(),
                product.getQuantity(),
                determineStockStatus(product.getQuantity())
        );
    }
}
