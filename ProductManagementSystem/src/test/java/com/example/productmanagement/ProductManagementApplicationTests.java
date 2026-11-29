package com.example.productmanagement;

import com.example.productmanagement.dto.ProductRequestDTO;
import com.example.productmanagement.dto.ProductResponseDTO;
import com.example.productmanagement.service.ProductService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProductManagementApplicationTests {

    @Autowired
    private ProductService productService;

    @Test
    void contextLoads() {
        assertNotNull(productService);
    }

    @Test
    @DisplayName("Test CRUD and Filter Business Logic")
    void testCrudAndFilters() {
        // 1. Add Product
        ProductRequestDTO request = new ProductRequestDTO(
                "Test Mechanical Keyboard",
                "Peripherals",
                new BigDecimal("79.99"),
                8
        );
        ProductResponseDTO created = productService.addProduct(request);
        assertNotNull(created.getProductId());
        assertEquals("Test Mechanical Keyboard", created.getProductName());
        assertEquals("In Stock", created.getStockStatus());

        // 2. Get by ID
        ProductResponseDTO retrieved = productService.getProductById(created.getProductId());
        assertEquals(created.getProductId(), retrieved.getProductId());

        // 3. Update Product to Low Stock
        request.setQuantity(3);
        ProductResponseDTO updated = productService.updateProduct(created.getProductId(), request);
        assertEquals(3, updated.getQuantity());
        assertEquals("Low Stock", updated.getStockStatus());

        // 4. Update Product to Out of Stock
        request.setQuantity(0);
        ProductResponseDTO outOfStock = productService.updateProduct(created.getProductId(), request);
        assertEquals(0, outOfStock.getQuantity());
        assertEquals("Out of Stock", outOfStock.getStockStatus());

        // 5. Filter by price
        List<ProductResponseDTO> priceFiltered = productService.filterByPrice(new BigDecimal("50.00"));
        assertFalse(priceFiltered.isEmpty());

        // 6. Filter by category (case-insensitive)
        List<ProductResponseDTO> categoryFiltered = productService.filterByCategory("peripherals");
        assertFalse(categoryFiltered.isEmpty());

        // 7. Get top stock
        List<ProductResponseDTO> topStock = productService.getTopStockProducts(5);
        assertFalse(topStock.isEmpty());

        // 8. Delete Product
        productService.deleteProduct(created.getProductId());
    }
}
