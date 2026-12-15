
package com.inventory.inventory_backend.dto;

import com.inventory.inventory_backend.entity.Product;

public class ProductMapper {

    public static ProductResponseDTO toDTO(Product product) {

        return new ProductResponseDTO(
            product.getId(),
            product.getProductName(),
            product.getSku(),
            product.getCategory().getId(),
            product.getCategory().getCategoryName(),
            product.getPurchasePrice(),
            product.getSellingPrice(),
            product.getQuantity(),
            product.getMinimumStock(),
            product.getDescription(),
            product.getImageUrl()
        );
    }
}
