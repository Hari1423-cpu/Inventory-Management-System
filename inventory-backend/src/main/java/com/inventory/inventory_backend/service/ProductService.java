
package com.inventory.inventory_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.inventory.inventory_backend.dto.ProductMapper;
import com.inventory.inventory_backend.dto.ProductResponseDTO;
import com.inventory.inventory_backend.entity.Category;
import com.inventory.inventory_backend.entity.Product;
import com.inventory.inventory_backend.repository.CategoryRepository;
import com.inventory.inventory_backend.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<ProductResponseDTO> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(ProductMapper::toDTO)
                .toList();
    }

    public ProductResponseDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found with ID: " + id));

        return ProductMapper.toDTO(product);
    }

    public ProductResponseDTO addProduct(Product product) {

        if (productRepository.existsBySku(product.getSku())) {
            throw new RuntimeException("SKU already exists!");
        }

        Category category = categoryRepository.findById(
                product.getCategory().getId())
                .orElseThrow(() ->
                    new RuntimeException("Category not found!"));

        product.setCategory(category);

        Product savedProduct = productRepository.save(product);

        return ProductMapper.toDTO(savedProduct);
    }

    public ProductResponseDTO updateProduct(Long id, Product updatedProduct) {

        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found with ID: " + id));

        if (productRepository.existsBySkuAndIdNot(
                updatedProduct.getSku(), id)) {
            throw new RuntimeException("SKU already exists!");
        }

        Category category = categoryRepository.findById(
                updatedProduct.getCategory().getId())
                .orElseThrow(() ->
                    new RuntimeException("Category not found!"));

        existingProduct.setProductName(updatedProduct.getProductName());
        existingProduct.setSku(updatedProduct.getSku());
        existingProduct.setCategory(category);
        existingProduct.setPurchasePrice(updatedProduct.getPurchasePrice());
        existingProduct.setSellingPrice(updatedProduct.getSellingPrice());
        existingProduct.setQuantity(updatedProduct.getQuantity());
        existingProduct.setMinimumStock(updatedProduct.getMinimumStock());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setImageUrl(updatedProduct.getImageUrl());

        Product savedProduct = productRepository.save(existingProduct);

        return ProductMapper.toDTO(savedProduct);
    }

    public void deleteProduct(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found with ID: " + id));

        productRepository.delete(product);
    }
}
