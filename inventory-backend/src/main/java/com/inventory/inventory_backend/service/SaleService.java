
package com.inventory.inventory_backend.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.inventory_backend.entity.Sale;
import com.inventory.inventory_backend.entity.SaleItem;
import com.inventory.inventory_backend.entity.Product;
import com.inventory.inventory_backend.entity.StockMovement;

import com.inventory.inventory_backend.repository.SaleRepository;
import com.inventory.inventory_backend.repository.SaleItemRepository;
import com.inventory.inventory_backend.repository.ProductRepository;
import com.inventory.inventory_backend.repository.StockMovementRepository;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final SaleItemRepository saleItemRepository;
    private final ProductRepository productRepository;
    private final StockMovementRepository stockMovementRepository;

    public SaleService(
            SaleRepository saleRepository,
            SaleItemRepository saleItemRepository,
            ProductRepository productRepository,
            StockMovementRepository stockMovementRepository) {

        this.saleRepository = saleRepository;
        this.saleItemRepository = saleItemRepository;
        this.productRepository = productRepository;
        this.stockMovementRepository = stockMovementRepository;
    }

    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }

    @Transactional
    public Sale addSale(Sale sale, List<SaleItem> items) {

        sale.setUserId(1L);

        if (sale.getSaleDate() == null) {
            sale.setSaleDate(LocalDate.now());
        }

        BigDecimal total = BigDecimal.ZERO;

        for (SaleItem item : items) {

            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new RuntimeException("Quantity must be greater than zero");
            }

            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            if (product.getQuantity() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + product.getProductName());
            }

            BigDecimal price = product.getSellingPrice();

            BigDecimal subtotal = price.multiply(
                    BigDecimal.valueOf(item.getQuantity()));

            item.setUnitPrice(price);
            item.setSubtotal(subtotal);

            total = total.add(subtotal);

            product.setQuantity(product.getQuantity() - item.getQuantity());

            productRepository.save(product);
        }

        sale.setTotalAmount(total);

        Sale savedSale = saleRepository.save(sale);

        for (SaleItem item : items) {

            item.setSaleId(savedSale.getId());
            saleItemRepository.save(item);

            StockMovement movement = new StockMovement();

            movement.setProductId(item.getProductId());
            movement.setUserId(1L);
            movement.setMovementType("SALE");
            movement.setQuantity(item.getQuantity());
            movement.setReferenceId(savedSale.getId());
            movement.setRemarks("Stock reduced through sale");

            stockMovementRepository.save(movement);
        }

        return savedSale;
    }
}
