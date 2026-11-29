package com.example.productmanagement.controller;

import com.example.productmanagement.dto.ProductRequestDTO;
import com.example.productmanagement.dto.ProductResponseDTO;
import com.example.productmanagement.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;

    @Autowired
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    /**
     * Add a product
     * POST /api/v1/products
     * Status: 201 Created
     */
    @PostMapping
    public ResponseEntity<ProductResponseDTO> addProduct(@Valid @RequestBody ProductRequestDTO requestDTO) {
        ProductResponseDTO createdProduct = productService.addProduct(requestDTO);
        return new ResponseEntity<>(createdProduct, HttpStatus.CREATED);
    }

    /**
     * Get all products
     * GET /api/v1/products
     * Status: 200 OK
     */
    @GetMapping
    public ResponseEntity<List<ProductResponseDTO>> getAllProducts() {
        List<ProductResponseDTO> products = productService.getAllProducts();
        return ResponseEntity.ok(products);
    }

    /**
     * Get product by ID
     * GET /api/v1/products/{productId}
     * Status: 200 OK
     */
    @GetMapping("/{productId}")
    public ResponseEntity<ProductResponseDTO> getProductById(@PathVariable Integer productId) {
        ProductResponseDTO product = productService.getProductById(productId);
        return ResponseEntity.ok(product);
    }

    /**
     * Update product
     * PUT /api/v1/products/{productId}
     * Status: 200 OK
     */
    @PutMapping("/{productId}")
    public ResponseEntity<ProductResponseDTO> updateProduct(
            @PathVariable Integer productId,
            @Valid @RequestBody ProductRequestDTO requestDTO) {
        ProductResponseDTO updatedProduct = productService.updateProduct(productId, requestDTO);
        return ResponseEntity.ok(updatedProduct);
    }

    /**
     * Delete product
     * DELETE /api/v1/products/{productId}
     * Status: 204 No Content
     */
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Integer productId) {
        productService.deleteProduct(productId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Filter by minimum price
     * GET /api/v1/products/reports/price?minPrice=100
     * Status: 200 OK
     */
    @GetMapping("/reports/price")
    public ResponseEntity<List<ProductResponseDTO>> filterByPrice(
            @RequestParam("minPrice") BigDecimal minPrice) {
        List<ProductResponseDTO> products = productService.filterByPrice(minPrice);
        return ResponseEntity.ok(products);
    }

    /**
     * Filter by category
     * GET /api/v1/products/reports/category?category=Electronics
     * Status: 200 OK
     */
    @GetMapping("/reports/category")
    public ResponseEntity<List<ProductResponseDTO>> filterByCategory(
            @RequestParam("category") String category) {
        List<ProductResponseDTO> products = productService.filterByCategory(category);
        return ResponseEntity.ok(products);
    }

    /**
     * Get top-stock products
     * GET /api/v1/products/reports/top-stock?limit=5
     * Status: 200 OK
     */
    @GetMapping("/reports/top-stock")
    public ResponseEntity<List<ProductResponseDTO>> getTopStockProducts(
            @RequestParam(name = "limit", defaultValue = "5") int limit) {
        List<ProductResponseDTO> products = productService.getTopStockProducts(limit);
        return ResponseEntity.ok(products);
    }
}
